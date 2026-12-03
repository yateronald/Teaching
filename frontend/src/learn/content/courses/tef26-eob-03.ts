import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Master persuasive B2 communication in TEF Expression Orale Section B on everyday eco-lifestyle topics: daily carpooling, zero-waste bulk groceries, certified refurbished tech, and neighborhood tool-sharing libraries. You will overcome friend skepticism around convenience, hygiene, reliability, and cost savings using Acknowledge-Reframe-Resolve without ever sounding preachy.',
    'Maîtrisez l’argumentation B2 en section B du TEF sur l’écologie du quotidien : covoiturage domicile-travail, courses en vrac sans gaspillage, matériel reconditionné et partage d’objets de quartier. Vous convaincrez un ami sceptique sur la praticité, l’hygiène, la fiabilité et les économies grâce à Reconnaître-Recadrer-Résoudre, sans jamais adopter un ton moralisateur.',
  ),
  outcomes: [
    b('Pitch carpooling, bulk shopping, and second-hand offers via savings and convenience rather than guilt', 'Motiver sur covoiturage, vrac et seconde main par l’économie et la praticité plutôt que la morale'),
    b('Refute hygiene, battery-wear, and breakdown doubts with concrete guarantees and inspection standards', 'Répondre aux doutes sur l’hygiène, l’usure et les pannes grâce aux garanties et contrôles'),
    b('Maintain natural B2 concessions in friendly tu (tu as raison sur ce point, cela dit)', 'Utiliser des concessions B2 fluides au tutoiement (tu as raison sur ce point, cela dit)'),
    b('Handle multi-turn skepticism on eco-habits smoothly until reaching a zero-risk trial compromise', 'Conduire une discussion serrée jusqu’à un compromis d’essai sans risque ni engagement'),
  ],
};

const DOC_COVOITURAGE_COMMUTER: Doc = {
  look: 'ad',
  title: b('Annonce : Réseau CoVoit’Urbain Montréal', 'Annonce : Réseau CoVoit’Urbain Montréal'),
  text: 'RÉSEAU COVOIT’URBAIN MONTRÉAL\nPartagez vos trajets domicile-travail avec des usagers vérifiés du même secteur\nPartage automatique des frais d’essence et voies réservées accessibles dès deux passagers\nGarantie retour en taxi offerte en cas d’annulation de dernière minute.',
};

const DOC_EPICERIE_VRAC: Doc = {
  look: 'page',
  title: b('Page web : Épicerie Bocal & Mesure Lyon', 'Page web : Épicerie Bocal & Mesure Lyon'),
  text: 'ÉPICERIE BOCAL & MESURE LYON\nProduits frais, bio et locaux vendus en vrac au gramme près, sans emballage superflu\nBocaux consignés lavés à haute température en laboratoire\nNouveau : commandez votre panier en ligne et récupérez-le prêt en dix minutes !',
};

const DOC_RECONDITIONNE: Doc = {
  look: 'notice',
  title: b('Affiche : Boutique Seconde Vie Québec', 'Affiche : Boutique Seconde Vie Québec'),
  text: 'BOUTIQUE SECONDE VIE QUÉBEC\nOrdinateurs portables, téléphones et électroménager reconditionnés et vérifiés sur trente points de contrôle\nBatteries remplacées dès que la capacité passe sous quatre-vingt-dix pour cent\nGarantie complète vingt-quatre mois avec échange rapide et économie moyenne de quarante pour cent.',
};

const DOC_OBJETHEQUE: Doc = {
  look: 'ad',
  title: b('Annonce : L’Objethèque de Quartier Toulouse', 'Annonce : L’Objethèque de Quartier Toulouse'),
  text: 'L’OBJETHÈQUE DE QUARTIER TOULOUSE\nEmpruntez perceuse, shampouineuse, appareil à raclette ou matériel de camping pour 20 € par an\nRéservation en ligne en un clic avec créneau de retrait souple\nChaque appareil est désinfecté et révisé entre deux emprunts.',
};

const DOC_EXAM_MOBILITE_DOUCE: Doc = {
  look: 'page',
  title: b('Annonce type TEF : Défi Trajets Partagés Bordeaux', 'Annonce type TEF : Défi Trajets Partagés Bordeaux'),
  text: 'DÉFI TRAJETS PARTAGÉS BORDEAUX\nPlateforme locale reliant les salariés de la même zone d’activité pour covoiturer ou alterner vélo et voiture\nProfils vérifiés par courriel professionnel et frais divisés par trois\nPlaces de stationnement réservées à l’entrée des bureaux - Trente jours d’essai gratuit sans engagement.',
};

const C = 'tef26-eob-03';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eob-03-l1-pitching-without-preaching', 'tef26-eob-03-l1-convaincre-sans-faire-la-morale'],
    b('Convincing without preaching: carpooling via real savings', 'Covoiturage : convaincre sans jamais faire la morale'),
    b('Persuade a skeptical commuter friend to try carpooling by leading with time saved, lower fuel costs, and safety.', 'Motiver un ami sceptique à tester le covoiturage grâce au gain de temps, aux économies et à la sécurité, sans ton moralisateur.'),
    [
      b('Avoid preachy eco-lectures and anchor persuasion in personal convenience and wallet savings', 'Éviter les discours moralisateurs pour privilégier gain de temps, confort et économies'),
      b('Counter carpooling fears (awkward silence, last-minute cancellations) using concrete guarantees', 'Lever les craintes du covoiturage (gêne, imprévus, fiabilité) grâce aux garanties de l’offre'),
      b('Use natural B2 concession structures (j’entends bien que, cela dit) in informal tu', 'Employer les concessions B2 naturelles (j’entends bien que, cela dit) au tutoiement'),
    ],
    12,
    [
      exam(
        b('B2 Golden Rule on Eco Topics: Zero Guilt, 100% Practical Value', 'Règle d’or B2 sur l’écologie : zéro culpabilisation, cent pour cent pragmatique'),
        b(
          'On environment prompts, B1 candidates often lecture their friend (*« Tu dois réduire ton empreinte carbone pour la planète ! »*). At **B2**, sounding preachy lowers your persuasiveness! Frame eco-solutions around **money saved**, **minutes gained in carpool lanes**, **backup guarantees**, and **zero daily hassle**; let sustainability remain a welcome side benefit.',
          'Sur les thèmes écologiques, l’erreur fréquente consiste à sermonner son ami (*« Tu pollues trop, il faut sauver la planète ! »*). Au niveau **B2**, un ton moralisateur nuit à la persuasion ! Mettez d’abord en avant **les économies concrètes**, **le gain de temps en voie réservée** et les **garanties de fiabilité**, l’impact écologique devenant un bonus naturel.',
        ),
      ),
      card(
        b('B2 Concession + Reframe Moves for Carpooling', 'Concessions et recadrages B2 sur le covoiturage'),
        b(
          'To sound mature and natural in **tu**, acknowledge your friend’s comfort habits calmly before reframing:',
          'Pour convaincre avec tact en **tutoiement**, reconnaissez d’abord ses habitudes avant d’apporter un argument concret :',
        ),
        {
          ex: [
            ['J’entends bien que tu tiennes à ta liberté le matin, mais justement tu économises la moitié de ton essence dès la première semaine.', b('I hear you on valuing your morning freedom, though precisely you save half your fuel from week one.', 'Concède la liberté personnelle tout en chiffrant l’avantage immédiat.')],
            ['Cela dit, grâce aux voies réservées dès deux passagers, tu gagnes facilement vingt minutes sur les ponts aux heures de pointe.', b('That said, thanks to carpool lanes from two passengers up, you easily save twenty minutes on bridges during rush hour.', 'Transforme une contrainte perçue en gain de temps réel.')],
            ['Et si ton conducteur a un imprévu, la plateforme t’offre le retour en taxi sans que tu restes bloqué au bureau.', b('And if your driver has an unexpected cancellation, the platform covers a taxi home so you never get stranded at the office.', 'Supprime la peur majeure de rester coincé le soir.')],
          ],
        },
      ),
      flash(
        b('B2 pragmatic persuasion & carpooling lexis', 'Connecteurs B2 et lexique du covoiturage'),
        [
          ['j’entends bien que…', b('I totally hear / understand that… (with subjunctive)', 'concession B2 fluide avant d’apporter une nuance')],
          ['cela dit', b('that said / having said that', 'introduit calmement un avantage ou un contre-argument')],
          ['sans parler de…', b('not to mention…', 'ajoute un bénéfice supplémentaire de façon naturelle')],
          ['les frais d’essence', b('fuel / gas expenses', 'budget carburant partagé entre conducteur et passager')],
          ['des voies réservées', b('carpool / HOV lanes', 'voies rapides évitant une grande partie des embouteillages')],
          ['un usager vérifié', b('a verified commuter / user', 'personne dont l’identité et l’emploi ont été contrôlés')],
        ],
      ),
      doc(
        DOC_COVOITURAGE_COMMUTER,
        b('Which pitch for CoVoit’Urbain Montréal sounds most persuasive at B2 without lecturing?', 'Quelle accroche sur CoVoit’Urbain Montréal convainc le mieux au niveau B2 sans ton moralisateur ?'),
        [
          b('Écoute, je sais que tu n’aimes pas dépendre des autres pour tes trajets, mais regarde : grâce aux voies réservées vous évitez les bouchons du matin, tu divises ton essence, et si quelqu’un annule tu as même un taxi gratuit pour rentrer !', 'Écoute, je sais que tu n’aimes pas dépendre des autres pour tes trajets, mais regarde : grâce aux voies réservées vous évitez les bouchons du matin, tu divises ton essence, et si quelqu’un annule tu as même un taxi gratuit pour rentrer !'),
          b('Tu dois absolument arrêter de prendre ta voiture tout seul parce que les émissions de carbone détruisent notre climat rapidement.', 'Tu dois absolument arrêter de prendre ta voiture tout seul parce que les émissions de carbone détruisent notre climat rapidement.'),
          b('Le réseau CoVoit’Urbain Montréal permet de partager les trajets domicile-travail avec des usagers vérifiés du même secteur.', 'Le réseau CoVoit’Urbain Montréal permet de partager les trajets domicile-travail avec des usagers vérifiés du même secteur.'),
          b('Si tu refuses de covoiturer chaque matin, ne te plains plus jamais du prix de l’essence ou des embouteillages.', 'Si tu refuses de covoiturer chaque matin, ne te plains plus jamais du prix de l’essence ou des embouteillages.'),
        ],
        {
          timer: 40,
          explain: b('Anticipates his desire for independence, highlights HOV time savings + split fuel + guaranteed taxi backup, with zero guilt-tripping!', 'Anticipe le besoin d’autonomie, met en avant gain de temps, budget et taxi garanti, sans aucune leçon de morale.'),
        },
      ),
      hear(
        'Le partage de frais c’est tentant, c’est vrai. Mais franchement, faire trente minutes de route à sept heures trente du matin avec un inconnu qui parle non-stop, ça me stresse d’avance !',
        b('What two practical reservations does your friend raise here?', 'Quelles deux réserves pratiques votre ami exprime-t-il ici ?'),
        [
          b('Anxiety about riding with a stranger and dread of forced small talk at 7:30 a.m.', 'Inquiétude de monter avec un inconnu et crainte d’être forcé de discuter à sept heures trente'),
          b('Complaint that thirty minutes is too short and fuel savings are too small', 'Plainte que trente minutes soient trop courtes et que les économies soient faibles'),
          b('Fear that verified colleagues live in a completely different city', 'Peur que les collègues vérifiés habitent dans une autre ville'),
          b('Refusal to ever take a taxi if a driver cancels late', 'Refus absolu de rentrer en taxi si un conducteur annule'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('Notice social comfort matters as much as money: riding with a stranger (« un inconnu ») and morning quiet (« parle non-stop »).', 'Repérez l’appréhension sociale : monter avec un inconnu et devoir faire la conversation dès sept heures trente.'),
        },
      ),
      mc(
        P.best,
        [
          b('Tu as tout à fait raison, le matin on a besoin de calme ! Justement ce sont des collègues vérifiés du même secteur, et sur l’appli tu peux indiquer tes préférences de trajet silencieux et écouter tes podcasts tranquille.', 'Tu as tout à fait raison, le matin on a besoin de calme ! Justement ce sont des collègues vérifiés du même secteur, et sur l’appli tu peux indiquer tes préférences de trajet silencieux et écouter tes podcasts tranquille.'),
          b('Mais non, discuter à sept heures trente du matin met de bonne humeur et te permet de te faire de nouveaux amis.', 'Mais non, discuter à sept heures trente du matin met de bonne humeur et te permet de te faire de nouveaux amis.'),
          b('C’est quand même plus important de réduire la pollution que de garder ton silence le matin !', 'C’est quand même plus important de réduire la pollution que de garder ton silence le matin !'),
          b('Si tu es timide avec des collègues du secteur, prends alors le métro tout seul pendant une heure.', 'Si tu es timide avec des collègues du secteur, prends alors le métro tout seul pendant une heure.'),
        ],
        {
          fr: 'Comment répondre au niveau B2 à sa peur de devoir bavarder tôt le matin ?',
          explain: b('Validates morning quiet (« Tu as tout à fait raison »), cites verified local commuters, and mentions silent-ride preferences / listening to podcasts.', 'Valide son besoin de calme, rassure sur les profils vérifiés et propose l’option trajet calme avec écouteurs.'),
        },
      ),
      pairs(
        P.match,
        [
          ['sans ton moralisateur', b('without sounding preachy', 'en évitant de culpabiliser ou de faire la leçon')],
          ['des voies réservées', b('priority carpool lanes', 'files rapides permettant de doubler les bouchons')],
          ['en cas d’imprévu', b('in case something comes up', 'si un changement soudain annule le trajet prévu')],
          ['tu as tout à fait raison', b('you are completely right', 'validation franche d’une objection légitime')],
          ['diviser la facture par deux', b('to cut the bill in half', 'réduire de moitié ses dépenses mensuelles')],
        ],
      ),
      gap(
        P.completeText,
        'J’___ bien que tu tiennes à ton calme le matin, ___ dit ce sont des collègues vérifiés du secteur et tu peux tester juste une ___ sans engagement.',
        [['entends'], ['cela'], ['semaine']],
        {
          choices: [
            ['entends', 'oublie', 'refuse'],
            ['cela', 'jamais', 'pourtant'],
            ['semaine', 'voiture', 'garantie'],
          ],
          explain: b('Polite B2 phrasing: « J’entends bien que… », « cela dit… », and low-risk trial « juste une semaine ». ', 'Tournure B2 fluide : « J’entends bien que… », « cela dit » et essai sans risque.'),
        },
      ),
      ord(
        P.order,
        'Cela dit , tu gagnes vingt minutes grâce aux voies réservées !',
        {
          tr: b('That said, you save twenty minutes thanks to the carpool lanes!', 'Cela dit, tu gagnes vingt minutes grâce aux voies réservées !'),
          extra: ['vous'],
          explain: b('B2 concession transition « Cela dit , » + concrete personal payoff « tu gagnes vingt minutes grâce aux voies réservées ! ».', 'Transition nuancée suivie d’un avantage concret en temps gagné.'),
        },
      ),
      conj(
        'tenir',
        b('Present & subjunctive (expressing attachment to comfort: que tu tiennes à)', 'Présent et subjonctif (reconnaître ce à quoi un ami tient)'),
        [
          ['je', 'tiens'],
          ['tu', 'tiens'],
          ['que tu', 'tiennes'],
          ['nous', 'tenons'],
          ['ils', 'tiennent'],
        ],
        {
          given: [0, 3],
          explain: b('Subjunctive « que tu tiennes à ta liberté » after « J’entends bien que » or « Je comprends que » is a hallmark B2 structure!', 'Le subjonctif « que tu tiennes » après « Je comprends que » ou « J’entends bien que » valorise immédiatement le niveau B2.'),
        },
      ),
      say(
        'J’entends bien que tu tiennes à ton calme le matin, mais justement tu peux choisir des trajets silencieux, économiser sur l’essence et profiter des voies réservées.',
        b('I understand you value your morning quiet, though precisely you can pick silent rides, save on gas, and enjoy the carpool lanes.', 'J’entends bien que tu tiennes à ton calme le matin, mais justement tu peux choisir des trajets silencieux, économiser sur l’essence et profiter des voies réservées.'),
        { tip: b('Keep a respectful, calm tone on the subjunctive "tiennes" before brightening on the three concrete gains.', 'Soignez le subjonctif « tiennes » sur un ton posé avant d’enchaîner avec assurance sur les trois bénéfices.') },
      ),
    ],
    [
      b('Lead with practical gains (fuel budget, HOV lane speed, backup taxi) rather than ecological guilt.', 'Misez d’abord sur les bénéfices pratiques (essence, temps gagné, taxi garanti) plutôt que la culpabilisation.'),
      b('Use B2 concessions with subjunctive (« J’entends bien que tu tiennes à… ») to disarm resistance.', 'Utilisez les concessions B2 au subjonctif (« J’entends bien que tu tiennes à… ») pour désarmer la résistance.'),
      b('Solve social discomfort on carpooling directly via verified profiles and silent-ride preferences.', 'Répondez aux craintes sociales par les profils vérifiés et le choix de trajets silencieux.'),
    ],
    [
      ['j’entends bien que', b('I hear / acknowledge that (+ subj.)', 'marqueur B2 élégant d’écoute et de concession')],
      ['cela dit', b('that said / nonetheless', 'connecteur nuancé pour introduire un atout ou recadrage')],
      ['la voie réservée', b('carpool / priority lane', 'file de circulation réservée aux véhicules partagés ou bus')],
      ['l’autonomie (f.)', b('independence / freedom', 'liberté de choisir ses horaires sans dépendre d’autrui')],
      ['un trajet silencieux', b('a quiet ride', 'covoiturage où les passagers ne sont pas obligés de discuter')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eob-03-l2-zero-waste-hygiene-time-traps', 'tef26-eob-03-l2-vrac-hygiene-temps-et-pieges'],
    b('Zero-waste shopping: hygiene, time & preachy traps', 'Courses en vrac : hygiène, gain de temps et pièges B2'),
    b('Defuse skepticism around zero-waste bulk stores (time cost, jar weight, hygiene) while avoiding guilt-tripping traps.', 'Lever les doutes sur les épiceries en vrac (temps perdu, poids des bocaux, hygiène) en évitant les discours moralisateurs.'),
    [
      b('Identify preachy guilt-tripping vs convincing pragmatic B2 eco-arguments', 'Repérer et corriger les formules moralisatrices au profit d’arguments pragmatiques B2'),
      b('Reassure a busy friend on bulk-shop hygiene (high-temp washed deposit jars) and time (click-and-collect baskets)', 'Rassurer sur l’hygiène (bocaux consignés stérilisés) et le temps (paniers préparés en dix minutes)'),
      b('Sort eco-lifestyle responses into Pragmatic B2 Persuasion vs Moralizing / Unrealistic Trap', 'Distinguer une réponse B2 nuancée et réaliste d’une remarque culpabilisante ou naïve'),
    ],
    12,
    [
      trap(
        b('Two Eco-Persuasion Traps at B2: Moralizing & Ignoring Convenience', 'Deux pièges en Section B : culpabiliser et nier les contraintes'),
        b(
          'Examiners test eco-lifestyle pitches specifically to see if you stay realistic and respectful. Avoid: **1. Guilt-tripping** (*« Tous tes emballages en plastique polluent la planète, il faut faire un effort ! »*); **2. Denying real hassle** (*« Faire ses courses en vrac ne prend jamais plus de temps ! »*). Instead, **admit the friction** and cite **smart convenience fixes** (*bocaux déjà préparés*, *achat au gramme près sans gaspillage*).',
          'Sur les sujets écologiques, le jury vérifie votre réalisme et votre tact. Évitez : **1. Culpabiliser votre ami** (*« Tes emballages détruisent la planète ! »*) ; **2. Nier la contrainte réelle** (*« C’est faux, le vrac ne prend aucun temps ! »*). Reconnaissez plutôt le frein et citez les **solutions pratiques** (*panier déjà prêt*, *zéro gâchis au gramme près*).',
        ),
      ),
      tip(
        b('Turning Bulk Shopping Into a Time & Money Saver', 'Transformer le vrac en gain d’argent et de temps'),
        b(
          'Friends assume zero-waste means carrying heavy glass jars and scrubbing containers. Reframe with three clean B2 facts:',
          'Votre ami imagine souvent des bocaux lourds et une perte de temps. Recadrez avec ces trois arguments pragmatiques :',
        ),
        {
          ex: [
            ['Tu achètes au gramme près exactement ce dont tu as besoin pour une recette, donc tu ne jettes plus jamais la moitié d’un paquet entamé.', b('You buy by the exact gram just what a recipe needs, so you never throw out half an opened bag again.', 'Montre l’économie directe en évitant le gaspillage alimentaire.')],
            ['Côté hygiène, les bocaux consignés sont lavés à haute température en laboratoire, exactement comme les bouteilles en verre.', b('Hygiene-wise, deposit jars are washed at high temperature in a facility, just like glass bottles.', 'Répond factuellement à la peur sanitaire.')],
            ['Et si tu manques de temps la semaine, tu commandes ton panier en ligne et il est prêt en dix minutes sans faire la queue.', b('And if you lack time on weekdays, you order your basket online and it is ready in ten minutes with no line.', 'Supprime complètement la peur de perdre du temps au magasin.')],
          ],
        },
      ),
      flash(
        b('Zero-waste & bulk shopping vocabulary (B2)', 'Lexique B2 du vrac et du zéro déchet'),
        [
          ['acheter au gramme près', b('to buy to the exact gram', 'prendre juste la quantité voulue sans surplus')],
          ['des bocaux consignés', b('deposit / returnable glass jars', 'contenants réutilisables rapportés contre une petite consigne')],
          ['le gaspillage alimentaire', b('food waste', 'aliments achetés en trop qui finissent à la poubelle')],
          ['lavés à haute température', b('washed / sanitized at high heat', 'garantie d’hygiène industrielle rassurante')],
          ['un emballage superflu', b('excess / unnecessary packaging', 'carton ou plastique inutile autour des produits')],
          ['faire la queue', b('to wait in line / queue', 'perdre du temps devant les caisses d’un magasin')],
        ],
      ),
      doc(
        DOC_EPICERIE_VRAC,
        b('On the Bocal & Mesure web page, which two details best counter "bulk stores are unhygienic and slow"?', 'Sur la page Bocal & Mesure, quels deux détails répondent à « le vrac manque d’hygiène et fait perdre du temps » ?'),
        [
          b('Deposit jars washed at high temperature in a lab, and online baskets ready for pickup in 10 minutes', 'Bocaux consignés lavés à haute température en laboratoire et paniers commandés en ligne prêts en dix minutes'),
          b('Fresh organic food sold without packaging in the city of Lyon', 'Produits frais et bio vendus sans emballage superflu à Lyon'),
          b('Bringing your own dusty backpacks from home to scoop flour yourself', 'Apporter ses propres sacs de la maison pour peser la farine soi-même'),
          b('Spending forty minutes scrubbing glass jars after every grocery run', 'Passer quarante minutes à laver ses bocaux chez soi après chaque course'),
        ],
        {
          timer: 40,
          explain: b('Lab-sanitized deposit jars solve hygiene cleanly; 10-minute pre-packed online pickup eliminates slow weighing and queues!', 'Lavage haute température en laboratoire rassure sur l’hygiène ; commande en ligne prête en dix minutes supprime la lenteur.'),
        },
      ),
      hear(
        'Honnêtement, je cours déjà partout le soir après le boulot : si en plus je dois trimbaler cinq bocaux en verre vides dans mon sac toute la journée, ce n’est même pas la peine !',
        b('How should a B2 friend respond to this "heavy empty glass jars in my bag" objection?', 'Comment un ami B2 doit-il répondre à l’excuse des « cinq bocaux lourds dans mon sac toute la journée » ?'),
        [
          b('Je te comprends complètement, moi aussi je détesterais porter des bocaux au bureau ! Mais là, ils utilisent des bocaux consignés prêts sur place et tu récupères ton panier tout préparé en dix minutes en rentrant.', 'Je te comprends complètement, moi aussi je détesterais porter des bocaux au bureau ! Mais là, ils utilisent des bocaux consignés prêts sur place et tu récupères ton panier tout préparé en dix minutes en rentrant.'),
          b('Arrête de te plaindre pour cinq petits bocaux en verre, c’est le prix minimum à payer pour protéger notre environnement !', 'Arrête de te plaindre pour cinq petits bocaux en verre, c’est le prix minimum à payer pour protéger notre environnement !'),
          b('C’est faux, les bocaux en verre sont très légers si tu achètes moins d’épices chaque semaine.', 'C’est faux, les bocaux en verre sont très légers si tu achètes moins d’épices chaque semaine.'),
          b('Alors fais tes courses uniquement le samedi matin avec une grande valise à roulettes.', 'Alors fais tes courses uniquement le samedi matin avec une grande valise à roulettes.'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('Empathizes immediately (« moi aussi je détesterais… ») and proves you do NOT have to carry empty jars around thanks to deposit jars + pre-packed online baskets.', 'Partage son ressenti avec humour puis explique que le système de consigne et de retrait rapide évite de transporter des bocaux vides.'),
        },
      ),
      mc(
        P.best,
        [
          b('Sans parler du budget : en prenant au gramme près ce qu’il te faut pour une recette, tu arrêtes de payer pour des paquets entiers qui périment au fond du placard.', 'Sans parler du budget : en prenant au gramme près ce qu’il te faut pour une recette, tu arrêtes de payer pour des paquets entiers qui périment au fond du placard.'),
          b('De toute façon acheter des produits emballés dans du plastique est devenu complètement irresponsable aujourd’hui.', 'De toute façon acheter des produits emballés dans du plastique est devenu complètement irresponsable aujourd’hui.'),
          b('Il faut absolument que tu changes toutes tes habitudes alimentaires dès cette semaine.', 'Il faut absolument que tu changes toutes tes habitudes alimentaires dès cette semaine.'),
          b('L’épicerie Bocal et Mesure vend des produits bio et locaux à Lyon sans emballage superflu.', 'L’épicerie Bocal et Mesure vend des produits bio et locaux à Lyon sans emballage superflu.'),
        ],
        {
          fr: 'Quel argument B2 ajoute un bénéfice financier convaincant sans ton moralisateur ?',
          explain: b('Uses « Sans parler du budget » to frame exact-gram buying as preventing wasted food and wasted money.', 'Relie l’achat au gramme près aux économies concrètes sans aucune leçon de morale.'),
        },
      ),
      sort(
        b('Sort each sentence into Pragmatic B2 Eco-Persuasion vs Preachy / Unrealistic Trap.', 'Classez chaque réplique : Argumentation B2 pragmatique vs Piège moralisateur ou irréaliste.'),
        [b('Pragmatic B2 persuasion', 'Argumentation B2 pragmatique'), b('Preachy or unrealistic trap', 'Piège moralisateur ou naïf')],
        [
          ['Tu as raison pour le poids, mais grâce à la consigne tu ne transportes aucun bocal vide.', 0],
          ['Si tu continues à acheter sous plastique, tu es complice de la pollution mondiale.', 1],
          ['Tu commandes ton panier en ligne et tu le récupères déjà prêt en dix minutes.', 0],
          ['Peser vingt produits différents ne prend jamais plus de trois minutes !', 1],
          ['Acheter au gramme près évite surtout de jeter la moitié d’un paquet périmé.', 0],
          ['Tout le monde devrait boycotter les supermarchés classiques immédiatement.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Tu as ___ sur la question d’hygiène, mais les bocaux ___ sont stérilisés à haute température, sans ___ du temps gagné en commandant ton panier en ligne !',
        [['raison'], ['consignés'], ['parler']],
        {
          choices: [
            ['raison', 'tort', 'peur'],
            ['consignés', 'perdus', 'jetés'],
            ['parler', 'dire', 'payer'],
          ],
          explain: b('B2 concession and stack: « Tu as raison sur… », « bocaux consignés », and « sans parler du temps gagné… ».', 'Tournures B2 fluides : « Tu as raison sur… », « bocaux consignés » et « sans parler du temps gagné ». '),
        },
      ),
      ord(
        P.order,
        'En achetant au gramme près , tu ne gaspilles plus rien !',
        {
          tr: b('By buying to the exact gram, you waste nothing anymore!', 'En achetant au gramme près, tu ne gaspilles plus rien !'),
          extra: ['vous'],
          explain: b('Gérondif cause « En achetant au gramme près , » + personal payoff « tu ne gaspilles plus rien ! ».', 'Gérondif fluide mettant en valeur l’économie anti-gaspillage.'),
        },
      ),
      conj(
        'jeter',
        b('Present & future (stopping food and money waste - watch double t!)', 'Présent et futur (éviter de jeter aliments et argent)'),
        [
          ['je', 'jette'],
          ['tu', 'jettes'],
          ['on', 'jettera'],
          ['nous', 'jetons'],
          ['ils', 'jettent'],
        ],
        {
          given: [0, 3],
          explain: b('Like appeler, jeter doubles the consonant t before a mute syllable (« tu jettes », « ils jettent », « on jettera ») and keeps one t with nous/vous.', 'Double le t devant une syllabe muette (« tu jettes », « on jettera »), un seul t devant -ons/-ez (« nous jetons »).'),
        },
      ),
      say(
        'Tu as tout à fait raison de vérifier l’hygiène et le temps perdu, mais justement les bocaux consignés sont lavés à haute température et ton panier est prêt en dix minutes.',
        b('You are completely right to check hygiene and wasted time, though precisely the deposit jars are washed at high temperature and your basket is ready in ten minutes.', 'Tu as tout à fait raison de vérifier l’hygiène et le temps perdu, mais justement les bocaux consignés sont lavés à haute température et ton panier est prêt en dix minutes.'),
        { tip: b('Sound genuinely respectful during "Tu as tout à fait raison", then crisp and reassuring on the facts.', 'Validez ses préoccupations avec sérieux puis apportez les deux preuves pratiques sur un ton calme.') },
      ),
    ],
    [
      b('Never lecture friends about plastic or carbon footprints; anchor every eco-habit in convenience, hygiene, and wallet savings.', 'Ne sermonnez jamais un ami sur la planète ; misez d’abord sur praticité, hygiène prouvée et économies.'),
      b('Admit when an eco-habit sounds inconvenient at first (« moi aussi je détesterais porter cinq bocaux »), then present the smart workaround.', 'Reconnaissez la contrainte pratique avant de dévoiler la solution simple (consigne, clic-et-retrait).'),
      b('Use B2 linking expressions like « Tu as raison sur… », « Sans parler de… », and gérondif (« En achetant au gramme près… »).', 'Enrichissez votre oral avec « Tu as raison sur… », « Sans parler de… » et le gérondif.'),
    ],
    [
      ['un bocal consigné', b('a returnable / deposit glass jar', 'bocal en verre réutilisé contre remboursement d’une caution')],
      ['trimbaler (fam.)', b('to lug / carry around everywhere', 'transporter quelque chose d’encombrant toute la journée')],
      ['au gramme près', b('to the exact gram', 'en dosant exactement la quantité utile sans surplus')],
      ['périmer', b('to expire / go bad', 'dépasser la date limite de consommation')],
      ['sans parler de', b('not to mention / let alone', 'permet d’ajouter un second avantage fort avec naturel')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eob-03-l3-refurbished-tech-warranties-quality', 'tef26-eob-03-l3-reconditionne-qualite-et-garantie'],
    b('Refurbished & second-hand: beating quality & warranty fears', 'Seconde main et reconditionné : qualité et garantie'),
    b('Persuade a skeptical friend to choose certified refurbished tech over brand-new retail using warranties and quality checks.', 'Convaincre un ami sceptique de choisir du matériel reconditionné certifié grâce aux contrôles, batteries neuves et garanties.'),
    [
      b('Separate unverified peer-to-peer second-hand sales from certified 30-point refurbished hardware', 'Distinguer l’occasion entre particuliers du reconditionné vérifié et garanti vingt-quatre mois'),
      b('Handle persistent tech doubts (battery health, immediate defects, 40% price gap) calmly in tu', 'Répondre calmement aux craintes techniques (batterie usée, panne précoce, prix) au tutoiement'),
      b('Dictate and deliver nuanced B2 arguments distinguishing price value from risk', 'Écrire sous la dictée et prononcer des arguments nuancés sur le rapport qualité-prix'),
    ],
    13,
    [
      card(
        b('Separating "Random Second-Hand" from "Certified Refurbished"', 'Ne pas confondre « occasion risquée » et « reconditionné garanti »'),
        b(
          'When friends reject second-hand laptops or appliances, they imagine buying from a stranger with **no warranty** and a **dead battery**. At B2, draw that exact distinction calmly:',
          'Quand un ami refuse la seconde main, il pense à un achat sans recours avec une **batterie fatiguée**. Au niveau B2, tracez nettement la différence avec le **reconditionné certifié** :',
        ),
        {
          ex: [
            ['Je comprends que tu te méfies des achats entre particuliers sans garantie, moi non plus je ne prendrais pas ce risque pour un ordinateur.', b('I understand why you distrust peer-to-peer sales with no warranty, I would not take that risk for a laptop either.', 'Valide sa prudence légitime avant de distinguer l’offre certifiée.')],
            ['Sauf qu’ici on parle de reconditionné testé sur trente points de contrôle, avec une batterie neuve dès qu’elle passe sous quatre-vingt-dix pour cent.', b('Except here we are talking about refurbished gear tested on thirty checkpoints, with a replaced battery whenever health dips below ninety percent.', 'Démonte la peur de l’usure avec des chiffres précis du document.')],
            ['Résultat : tu as exactement la même garantie de vingt-quatre mois qu’en neuf, mais quarante pour cent moins cher !', b('Result: you get the exact same twenty-four-month warranty as brand-new, only forty percent cheaper!', 'Met en balance sécurité identique et gain financier massif.')],
          ],
        },
      ),
      doc(
        DOC_RECONDITIONNE,
        b('Your friend Mehdi says: "Used laptops always have worn-out batteries and break after two months!" Which facts refute this cleanly?', 'Mehdi affirme : « Un ordinateur d’occasion a une batterie morte et tombe en panne vite ! » Quels faits le réfutent ?'),
        [
          b('30-point inspection, battery replaced below 90% health, 24-month full warranty, and immediate swap', 'Trente points de contrôle, batterie changée sous quatre-vingt-dix pour cent, garantie vingt-quatre mois et échange rapide'),
          b('The shop sells laptops, phones, and small appliances in Quebec City', 'La boutique vend ordinateurs, téléphones et petit électroménager à Québec'),
          b('Average savings of 40 percent compared to standard brand-new models', 'Économie moyenne de quarante pour cent par rapport aux modèles neufs'),
          b('You receive a small discount if you fix the laptop yourself at home', 'Vous obtenez une remise si vous réparez l’ordinateur vous-même'),
        ],
        {
          timer: 40,
          explain: b('30 checkpoints + battery swap rule (<90%) refute quality/battery fears; 24-month full warranty + fast exchange refute breakdown risk!', 'Contrôles sur trente points et remplacement de batterie lèvent le doute sur l’usure ; garantie vingt-quatre mois et échange rapide rassurent sur les pannes.'),
        },
      ),
      dlg(
        b('Friend persuasion: convincing Mehdi on a certified refurbished laptop', 'Discussion entre amis : convaincre Mehdi pour un ordinateur reconditionné'),
        b('Mehdi’s laptop just died. He insists on buying brand-new despite the high cost because he fears hidden defects and dead batteries. Persuade him in tu.', 'L’ordinateur de Mehdi vient de lâcher. Il veut acheter du neuf malgré le prix par peur de la batterie usée et des pannes. Convainquez-le au tutoiement.'),
        [['Vous', 'f'], ['Mehdi', 'm']],
        [
          [0, { options: ['Salut Mehdi ! Toi qui dois vite racheter un ordinateur portable sans exploser ton budget ce mois-ci, j’ai pensé à une boutique de reconditionné super sérieuse à Québec où tu économises quarante pour cent avec une garantie complète. Tu y as déjà songé ?', 'Bonjour Mehdi, la boutique Seconde Vie Québec vend des ordinateurs portables et des téléphones vérifiés sur trente points de contrôle.', 'Mehdi, tu ne devrais surtout pas acheter un ordinateur neuf, c’est vraiment mauvais pour les ressources de la planète !'], explain: b('Open warmly in tu linking to his immediate laptop need + 40% savings + full warranty, without preaching.', 'Accroche ciblée sur son besoin urgent et son budget, sans lecture mécanique ni morale.') }],
          [1, 'Franchement, le matériel d’occasion je n’ai aucune confiance… La batterie ne tient jamais la charge et s’il tombe en panne dans trois mois, j’aurai perdu mon argent !', 'Honestly, I have zero trust in used hardware… The battery never holds a charge and if it breaks in three months, I will have wasted my money!'],
          [0, { options: ['Tu as cent pour cent raison de ne pas acheter à un inconnu sans filet ! Sauf que là ce n’est pas de l’occasion classique : chaque appareil passe trente points de contrôle et la batterie est changée dès qu’elle passe sous quatre-vingt-dix pour cent.', 'Mais non, toutes les batteries d’occasion marchent très bien pendant cinq ans sans aucun contrôle technique !', 'À quarante pour cent moins cher, c’est quand même normal d’accepter une batterie un peu fatiguée.'], explain: b('Validate his caution, separate peer-to-peer second-hand from certified refurbishment, and cite the 30 checks + 90% battery threshold!', 'Valide sa prudence, distingue occasion et reconditionné certifié, et cite trente points de contrôle et seuil batterie.') }],
          [1, 'D’accord pour la batterie, mais si l’écran ou le clavier lâche au bout de six mois, je reste bloqué sans ordinateur pendant trois semaines de réparation ?', 'Okay about the battery, though if the screen or keyboard fails after six months, am I stuck without a laptop for three weeks of repair?'],
          [0, { options: ['Justement non ! Ils offrent la même garantie complète de vingt-quatre mois que pour du neuf, avec un échange rapide prévu directement en boutique.', 'Tu n’as qu’à garder ton vieux téléphone pour travailler si l’écran lâche pendant la réparation.', 'Six mois sans panne ce serait déjà pas mal vu le petit prix payé au départ.'], explain: b('Use the remaining flyer guarantees directly: full 24-month warranty (matching retail!) + fast exchange.', 'Mobilise exactement les garanties en réserve : vingt-quatre mois complets et échange rapide.') }],
          [1, 'Vingt-quatre mois de garantie avec échange rapide et quarante pour cent d’économie en plus ? Franchement vu comme ça, ça vaut le coup qu’on passe voir la boutique cet après-midi !', 'Twenty-four months of warranty with fast exchange plus forty percent savings? Honestly seen that way, it is worth dropping by the shop this afternoon!'],
        ],
      ),
      hear(
        'Le seul point qui me gêne encore, c’est l’esthétique : je n’ai pas envie d’arriver en réunion chez mes clients avec un ordinateur plein de grosses rayures visibles.',
        b('How should you answer Mehdi’s last concern about visible scratches?', 'Comment répondre à cette dernière réserve sur les rayures visibles ?'),
        [
          b('Suggest going together to inspect the "like-new" grade in person with zero obligation to buy if any scratch bothers him', 'Proposer de passer voir ensemble l’état « comme neuf » en boutique sans aucune obligation d’achat si un défaut le gêne'),
          b('Tell him scratches prove he cares about ecology in front of his clients', 'Lui expliquer que les rayures prouvent son engagement écologique devant ses clients'),
          b('Remind him that laptops break inside backpacks anyway within a month', 'Lui rappeler que tous les ordinateurs se rayent vite dans un sac à dos'),
          b('Suggest covering the entire computer lid with stickers from the repair shop', 'Lui proposer de coller des autocollants sur tout le capot de l’ordinateur'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('Practical low-risk resolve: inspect the physical unit side by side in store; if it does not look spotless, walk out freely!', 'Solution pragmatique sans risque : aller vérifier l’état esthétique sur place avant de décider.'),
        },
      ),
      dict(
        'Ce n’est pas de l’occasion risquée : la garantie dure vingt-quatre mois complets.',
        {
          voice: 'f',
          hint: b('Watch the apostrophes in « Ce n’est » and « l’occasion », plus the hyphen in « vingt-quatre ».', 'Attention aux apostrophes « Ce n’est », « l’occasion » et au trait d’union de « vingt-quatre ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Il n’empêche que quarante pour cent d’économie sur un appareil pro garanti deux ans, ça te paye largement un bel écran externe en plus !', 'Il n’empêche que quarante pour cent d’économie sur un appareil pro garanti deux ans, ça te paye largement un bel écran externe en plus !'),
          b('Franchement acheter du neuf quand le reconditionné existe est vraiment un gaspillage impardonnable.', 'Franchement acheter du neuf quand le reconditionné existe est vraiment un gaspillage impardonnable.'),
          b('L’affiche indique que la boutique Seconde Vie Québec teste trente points de contrôle.', 'L’affiche indique que la boutique Seconde Vie Québec teste trente points de contrôle.'),
          b('Achète donc deux ordinateurs d’occasion comme ça tu en auras un de secours.', 'Achète donc deux ordinateurs d’occasion comme ça tu en auras un de secours.'),
        ],
        {
          fr: 'Quelle réplique B2 transforme l’économie financière en bénéfice concret séduisant ?',
          explain: b('Uses strong B2 connector « Il n’empêche que » and shows what 40% savings practically unlocks (« un bel écran externe »).', 'Emploie le connecteur nuancé « Il n’empêche que » et concrétise la somme économisée.'),
        },
      ),
      sort(
        b('Sort each argument by which friend doubt it resolves: Quality / Battery, Warranty / Risk, or Price / Value.', 'Classez chaque argument selon l’objection levée : Qualité / Batterie, Garantie / Risque ou Budget / Valeur.'),
        [b('Quality & battery', 'Qualité et batterie'), b('Warranty & zero risk', 'Garantie et sécurité'), b('Price & value', 'Budget et valeur')],
        [
          ['Batterie remplacée sous quatre-vingt-dix pour cent de capacité', 0],
          ['Garantie complète de vingt-quatre mois identique au neuf', 1],
          ['Économie moyenne de quarante pour cent sur la facture', 2],
          ['Matériel testé sur trente points de contrôle techniques', 0],
          ['Échange rapide prévu en cas de panne imprévue', 1],
          ['Reste du budget utilisable pour un autre accessoire utile', 2],
        ],
      ),
      gap(
        P.completeText,
        'Je comprends que tu te ___ des ventes entre particuliers, mais le reconditionné est ___ sur trente points et ___ pendant vingt-quatre mois.',
        [['méfies'], ['vérifié'], ['garanti']],
        {
          choices: [
            ['méfies', 'moques', 'trompes'],
            ['vérifié', 'cassé', 'caché'],
            ['garanti', 'oublié', 'rayé'],
          ],
          explain: b('Exact B2 grammar and collocations: subjunctive « que tu te méfies de », plus participles « vérifié » and « garanti ».', 'Subjonctif « que tu te méfies » suivi des deux garanties exactes : vérifié et garanti.'),
        },
      ),
      ord(
        P.order,
        'Ce n’est pas de l’occasion risquée , il est garanti deux ans !',
        {
          tr: b('It is not risky second-hand, it is guaranteed for two years!', 'Ce n’est pas de l’occasion risquée, il est garanti deux ans !'),
          extra: ['vous'],
          explain: b('Sharp distinction « Ce n’est pas de l’occasion risquée , » + strong proof « il est garanti deux ans ! ».', 'Distingue nettement l’occasion floue du matériel certifié garanti deux ans.'),
        },
      ),
      say(
        'Je comprends tout à fait que tu te méfies des pannes sur du matériel déjà utilisé, mais ici chaque appareil passe trente points de contrôle avec deux ans de garantie complète.',
        b('I completely understand that you are wary of breakdowns on previously used hardware, though here every device passes thirty checkpoints with a full two-year warranty.', 'Je comprends tout à fait que tu te méfies des pannes sur du matériel déjà utilisé, mais ici chaque appareil passe trente points de contrôle avec deux ans de garantie complète.'),
        { tip: b('Give clear weight to "trente points de contrôle" and "deux ans de garantie complète".', 'Appuyez posément sur les deux chiffres concrets pour rassurer immédiatement sur la fiabilité.') },
      ),
    ],
    [
      b('Always separate unverified private second-hand listings from certified, warranty-backed refurbished goods.', 'Distinguez toujours l’occasion sans filet du reconditionné vérifié et garanti vingt-quatre mois.'),
      b('Cite exact inspection metrics (30 checkpoints, 90% battery rule) to disarm technical skepticism calmly.', 'Apportez des critères précis (trente points de contrôle, seuil de batterie) face au scepticisme technique.'),
      b('When visual appearance worries a friend, suggest inspecting the product together in-store risk-free.', 'Face à un doute esthétique, proposez un passage en magasin sans obligation d’achat.'),
    ],
    [
      ['se méfier de', b('to be wary / distrustful of', 'rester prudent face à un risque éventuel')],
      ['le matériel reconditionné', b('refurbished hardware', 'appareil remis à neuf, testé et garanti par des professionnels')],
      ['il n’empêche que', b('even so / nevertheless', 'connecteur B2 fort pour ramener un argument décisif')],
      ['entre particuliers', b('peer-to-peer / between individuals', 'vente directe sans boutique ni garantie professionnelle')],
      ['sans filet', b('without a safety net / protection', 'sans recours ni garantie en cas de problème')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eob-03-l4-sharing-economy-hygiene-compromises', 'tef26-eob-03-l4-bibliotheque-objets-et-compromis'],
    b('Sharing economy: hygiene, ownership & B2 compromises', 'Objethèque et partage : hygiène, disponibilité et compromis'),
    b('Overcome skepticism around shared neighborhood tools and appliances without lecturing, building smooth B2 compromises.', 'Lever les doutes sur l’emprunt d’objets entre voisins (hygiène, disponibilité, envie de posséder) grâce aux compromis B2.'),
    [
      b('Address ownership bias ("I prefer owning my drill") through storage space and cost-per-use logic', 'Répondre au désir de posséder (« je préfère avoir le mien ») par la place et le coût réel par usage'),
      b('Sustain a multi-turn B2 friend dialogue handling hygiene, weekend availability, and convenience excuses', 'Tenir un dialogue B2 fluide face aux excuses d’hygiène, de disponibilité et de commodité'),
      b('Deliver three distinct B2 spoken turns covering hook, hygiene reframe, and pragmatic test compromise', 'Produire trois prises de parole B2 : accroche ciblée, garantie d’hygiène et compromis d’essai'),
    ],
    13,
    [
      tip(
        b('Defusing the "I Prefer Owning My Own Stuff" Objection', 'Désamorcer le réflexe « Je préfère avoir mon propre appareil »'),
        b(
          'In shared-economy prompts (tool libraries, toy swaps, shared appliances), friends often say *« C’est mieux d’avoir le sien chez soi »* or *« Emprunter des appareils de cuisine c’est peu hygiénique »*. Respond calmly with **space + frequency math** (*une perceuse sert douze minutes par an mais encombre le placard*), **professional disinfection**, and **annual value** (*vingt euros l’année*).',
          'Sur le partage d’objets, l’objection classique porte sur le confort de posséder (*« Je préfère avoir le mien »*) ou l’**hygiène**. Répondez avec pragmatisme : **gain de place** (une perceuse sert dix minutes par an mais prend de la place), **désinfection certifiée** et **rentabilité immédiate** (vingt euros pour toute l’année).',
        ),
      ),
      flash(
        b('B2 sharing-economy & compromise phrasing', 'Expressions B2 pour l’économie du partage'),
        [
          ['encombrer les placards', b('to clutter up the cupboards', 'prendre de la place inutilement pour un objet peu utilisé')],
          ['dormir au fond d’un tiroir', b('to sit unused in a drawer', 'rester rangé presque toute l’année sans servir')],
          ['désinfecté entre chaque prêt', b('sanitized between every loan', 'garantie stricte d’hygiène après chaque retour')],
          ['rentabilisé dès le premier usage', b('paid for on the very first use', 'coût inférieur à une seule location ou achat neuf')],
          ['ne pas se ruiner pour…', b('not to break the bank for…', 'éviter une dépense disproportionnée')],
          ['pour tester sans risque', b('to test risk-free', 'compromis d’essai minimal pour lever les dernières hésitations')],
        ],
      ),
      doc(
        DOC_OBJETHEQUE,
        b('Your friend Camille refuses to borrow a raclette grill or carpet cleaner for hygiene reasons. What solves this directly?', 'Camille refuse d’emprunter un appareil à raclette ou une shampouineuse par souci d’hygiène. Quel argument répond exactement ?'),
        [
          b('Every item is professionally disinfected and inspected between every single loan, and you save cupboard space plus hundreds of euros', 'Chaque appareil est désinfecté et révisé entre deux emprunts, tout en évitant d’encombrer les placards pour un usage annuel rare'),
          b('You should wash the machine at home using cold water before cooking with it', 'Il suffit de rincer l’appareil à l’eau froide chez soi avant de l’utiliser'),
          b('Only outdoor camping tents are available at the Toulouse tool library', 'Seules les tentes de camping sont proposées à L’Objethèque de Toulouse'),
          b('The 20-euro yearly fee is slightly higher than buying four brand-new appliances', 'L’abonnement annuel de vingt euros coûte plus cher que quatre appareils neufs'),
        ],
        {
          timer: 40,
          explain: b('Cites mandatory disinfection & maintenance between loans directly from the notice, paired with space & budget savings!', 'Mobilise la désinfection et la révision systématiques entre deux emprunts, plus le gain de place et d’argent.'),
        },
      ),
      dlg(
        b('Sustained B2 friend persuasion: L’Objethèque de Quartier', 'Dialogue B2 suivi : convaincre Camille sur L’Objethèque'),
        b('Camille values owning her own gear, worries about hygiene, and doubts items will be free when she needs them. Persuade her calmly in tu without lecturing.', 'Camille préfère posséder ses affaires, craint pour l’hygiène et doute de la disponibilité le week-end. Convainquez-la au tutoiement sans ton moralisateur.'),
        [['Vous', 'm'], ['Camille', 'f']],
        [
          [0, 'Salut Camille ! Toi qui disais justement manquer de place dans ton studio tout en ayant besoin d’une perceuse et d’un appareil à raclette ce mois-ci, tu connais L’Objethèque du quartier ? Pour vingt euros par an, tu empruntes tout ce qu’il te faut en un clic !', 'Hey Camille! Since you were just saying you lack space in your studio while needing a drill and a raclette grill this month, do you know the neighborhood tool library? For twenty euros a year, you borrow whatever you need in one click!'],
          [1, 'Hum, emprunter une shampouineuse ou un appareil de cuisine déjà utilisé par vingt inconnus… Question hygiène et propreté, ça me bloque franchement un peu.', 'Hmm, borrowing a carpet cleaner or kitchen appliance already used by twenty strangers… In terms of hygiene and cleanliness, that honestly puts me off a bit.'],
          [0, { options: ['Je comprends tout à fait cette réserve sur l’hygiène, moi aussi je suis exigeant là-dessus ! Sauf qu’ils désinfectent et révisent chaque appareil entre deux emprunts avant de le remettre en rayon.', 'Franchement c’est exagéré d’avoir peur des microbes sur un appareil à raclette, un coup d’éponge suffit !', 'Si tu achètes un appareil neuf juste pour une soirée, c’est vraiment mauvais pour la planète !'], explain: b('Validates hygiene concern seriously (« moi aussi je suis exigeant… »), then cites strict inspection + disinfection between loans.', 'Prend sa réserve au sérieux puis rassure grâce à la désinfection et révision entre chaque prêt.') }],
          [1, 'Bon, admettons pour le nettoyage. Mais le jour où j’organise un dîner improvisé samedi, si tout est déjà emprunté, je fais comment ? J’aime autant avoir mes propres affaires sous la main.', 'Alright, fair enough about cleaning. Yet the day I throw an impromptu Saturday dinner, if everything is already borrowed, what do I do? I prefer having my own things handy.'],
          [0, { options: ['Tu as raison, pour une cafetière du quotidien il vaut mieux avoir la sienne. Mais pour une perceuse ou une shampouineuse qui dort au fond d’un placard trois cent soixante jours par an, l’abonnement est rentabilisé dès le premier emprunt grâce à la réservation en ligne !', 'Alors si tu préfères entasser dix gros appareils inutiles dans ton studio de vingt mètres carrés, libre à toi !', 'De toute façon personne n’organise des dîners raclette le samedi soir au mois de juin.'], explain: b('Concedes smartly on everyday items, then contrasts rare-use appliances + studio space + instant 1-click online booking!', 'Concède intelligemment les objets quotidiens avant de recadrer sur les objets rares, la place et la réservation en un clic.') }],
          [1, 'C’est vrai que dans un petit studio, vingt euros l’année pour éviter de stocker une perceuse et une shampouineuse, c’est plutôt malin… Allez, j’accepte de passer voir leur catalogue en ligne avec toi !', 'True that in a small studio, twenty euros a year to avoid storing a drill and carpet cleaner is pretty smart… Alright, I agree to check out their online catalog with you!'],
        ],
      ),
      hear(
        'Le seul truc, c’est que je n’ai pas envie de courir à l’autre bout de la ville aux heures d’ouverture si jamais je finis le bureau à dix-neuf heures.',
        b('How should you answer Camille’s convenience worry about pickup hours?', 'Comment répondre à son souci pratique concernant les horaires de retrait ?'),
        [
          b('Remind her it is right in the neighborhood with flexible pickup slots, and offer to pick it up for her if she finishes late', 'Rappeler que c’est dans le quartier avec créneaux souples, et proposer de le récupérer pour elle si elle finit tard'),
          b('Tell her she should simply leave her office two hours early to borrow a drill', 'Lui dire qu’elle n’a qu’à quitter son bureau deux heures plus tôt pour emprunter'),
          b('Explain that twenty euros is already cheap so extra commuting time is normal', 'Expliquer que vingt euros est déjà peu cher donc le détour est normal'),
          b('Suggest asking the neighbors to buy their own tools instead', 'Lui conseiller de demander à ses voisins d’acheter leurs propres outils'),
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('Highlights neighborhood proximity + « créneau de retrait souple » from the ad, plus personal friend backup if she gets stuck late!', 'Rappelle la proximité du quartier et le créneau de retrait souple, tout en offrant un coup de main amical.'),
        },
      ),
      mc(
        P.best,
        [
          b('En réalité, dès le premier emprunt d’une shampouineuse ou d’une tente, tes vingt euros annuels sont déjà largement rentabilisés par rapport à l’achat neuf !', 'En réalité, dès le premier emprunt d’une shampouineuse ou d’une tente, tes vingt euros annuels sont déjà largement rentabilisés par rapport à l’achat neuf !'),
          b('De nos jours, posséder ses propres outils est devenu une habitude égoïste et dépassée.', 'De nos jours, posséder ses propres outils est devenu une habitude égoïste et dépassée.'),
          b('L’annonce mentionne la perceuse, la shampouineuse, l’appareil à raclette et le matériel de camping à Toulouse.', 'L’annonce mentionne la perceuse, la shampouineuse, l’appareil à raclette et le matériel de camping à Toulouse.'),
          b('Tu devrais jeter la moitié des affaires dans tes placards avant de t’abonner.', 'Tu devrais jeter la moitié des affaires dans tes placards avant de t’abonner.'),
        ],
        {
          fr: 'Quelle réplique démontre le mieux l’avantage financier immédiat sans moraliser ?',
          explain: b('Shows immediate break-even math (« dès le premier emprunt… largement rentabilisés ») in calm B2 phrasing.', 'Démontre le retour sur investissement immédiat dès la première utilisation sans aucune leçon.'),
        },
      ),
      gap(
        P.completeText,
        'J’entends bien que tu préfères garder tes outils sous la main, ___ dit une perceuse ___ au fond du placard presque toute l’année et l’abonnement est ___ dès le premier prêt !',
        [['cela'], ['dort'], ['rentabilisé']],
        {
          choices: [
            ['cela', 'jamais', 'donc'],
            ['dort', 'paie', 'casse'],
            ['rentabilisé', 'perdu', 'fermé'],
          ],
          explain: b('Idiomatic B2 persuasion: « cela dit », « dort au fond du placard », and « rentabilisé dès le premier prêt ».', 'Tournures B2 idiomatiques : « cela dit », « dort au fond du placard » et « rentabilisé dès le premier prêt ».'),
        },
      ),
      ord(
        P.order,
        'Chaque appareil est désinfecté et révisé entre deux emprunts !',
        {
          tr: b('Every appliance is disinfected and serviced between two loans!', 'Chaque appareil est désinfecté et révisé entre deux emprunts !'),
          extra: ['vous'],
          explain: b('Clean passive hygiene proof: « Chaque appareil est désinfecté et révisé entre deux emprunts ! ».', 'Garantie directe contre les craintes sanitaires.'),
        },
      ),
      say(
        'Salut Camille, toi qui manquais justement de place dans ton studio pour ranger des outils, tu connais l’Objethèque du quartier qui prête tout pour vingt euros par an ?',
        b('Hey Camille, since you were just short on space in your studio for storing tools, do you know the neighborhood tool library that lends everything for twenty euros a year?', 'Salut Camille, toi qui manquais justement de place dans ton studio pour ranger des outils, tu connais l’Objethèque du quartier qui prête tout pour vingt euros par an ?'),
        { tip: b('Hook right onto her small studio problem first so the solution feels tailored to her.', 'Partez de son manque de place dans le studio pour que l’offre apparaisse immédiatement utile.') },
      ),
      say(
        'Je comprends tout à fait ton souci d’hygiène sur les appareils partagés, mais justement chaque objet est désinfecté et vérifié systématiquement entre deux emprunts.',
        b('I completely understand your hygiene concern on shared appliances, though precisely every item is systematically disinfected and checked between two loans.', 'Je comprends tout à fait ton souci d’hygiène sur les appareils partagés, mais justement chaque objet est désinfecté et vérifié systématiquement entre deux emprunts.'),
        { tip: b('Validate calmly first, then give clear weight to "désinfecté et vérifié systématiquement".', 'Montrez d’abord que son exigence est normale puis affirmez avec clarté le protocole d’hygiène.') },
      ),
      say(
        'Tu as raison pour les objets de tous les jours, cela dit une perceuse qui dort au fond du placard coûte cher, alors que là vingt euros sont rentabilisés dès le premier essai.',
        b('You are right for everyday items, that said a drill sitting at the back of a cupboard costs a lot, whereas here twenty euros pay for themselves from the first try.', 'Tu as raison pour les objets de tous les jours, cela dit une perceuse qui dort au fond du placard coûte cher, alors que là vingt euros sont rentabilisés dès le premier essai.'),
        { tip: b('Keep the concession smooth on "Tu as raison", then brighten on "dès le premier essai".', 'Dosez bien la concession puis mettez en relief l’avantage économique immédiat.') },
      ),
    ],
    [
      b('Distinguish daily-use items (worth owning) from once-a-year gear (smarter to borrow and save space).', 'Séparez les objets quotidiens de ceux qui servent deux fois par an pour garder un discours réaliste.'),
      b('Answer hygiene objections with exact cleaning/maintenance facts rather than brushing them off.', 'Répondez aux craintes d’hygiène avec des garanties précises (désinfection et révision entre chaque prêt).'),
      b('Show break-even math clearly (« vingt euros rentabilisés dès le premier prêt ») to win pragmatic friends over.', 'Démontrez la rentabilité dès le premier usage pour convaincre les amis les plus pragmatiques.'),
    ],
    [
      ['rentabilisé', b('paid back / worthwhile financially', 'dont le coût est compensé par les économies réalisées')],
      ['dormir au placard', b('to sit unused in a closet', 'ne quasiment jamais servir pendant l’année')],
      ['encombrer', b('to clutter / take up too much space', 'occuper trop de place dans un petit logement')],
      ['systématiquement', b('systematically / every single time', 'de manière automatique sans exception')],
      ['sous la main', b('handy / right within reach', 'disponible immédiatement chez soi quand on en a besoin')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eob-03-l5-devoir-note-tef', 'tef26-eob-03-l5-devoir-note-tef'],
    b('Graded TEF Assignment: B2 Eco-Lifestyle Persuasion', 'Devoir noté type TEF : persuasion B2 sur l’écologie quotidienne'),
    b('Complete your graded B2 TEF Section B assignment persuading a skeptical friend on workplace carpooling and bike-sharing.', 'Réussir le devoir noté type TEF Section B (B2) pour convaincre un ami sceptique de tester une plateforme de mobilité partagée.'),
    [
      b('Deliver a tailored B2 hook on shared workplace commuting with zero moralizing', 'Présenter une plateforme de mobilité partagée en soixante secondes sans ton moralisateur'),
      b('Counter B2 skepticism around comfort, unpredictability, hygiene, and schedule freedom', 'Répondre avec nuance aux doutes de confort, d’imprévu, d’autonomie et de praticité'),
      b('Complete a multi-turn friend role-play and speak a polished B2 concession-reframe response aloud', 'Mener un dialogue B2 complet au tutoiement et prononcer un recadrage nuancé à voix haute'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section B B2 Eco-Persuasion', 'Devoir noté type TEF : EO Section B Écologie B2'),
        b(
          '**2026 Exam Protocol**: Read the Bordeaux shared-commute web page carefully, complete the **8 graded B2 items** evaluating non-preachy hooks, nuanced listening, pragmatic concessions, grammar, and dictation (zero penalty on MCQs), then lead the **capstone Section B dialogue** handling comfort, reliability, and independence doubts in friendly **tu**.',
          '**Protocole TEF 2026** : lisez la page Défi Trajets Partagés Bordeaux, réussissez les **huit épreuves notées B2** (accroche sans morale, écoute fine, concessions nuancées, grammaire et dictée, zéro point négatif en QCM), puis menez l’**échange final au tutoiement** sur le confort, la fiabilité et l’autonomie.',
        ),
      ),
      doc(
        DOC_EXAM_MOBILITE_DOUCE,
        b('Read DOC_EXAM_MOBILITE_DOUCE. Which 60-second opening pitch best reflects B2 persuasion without preaching?', 'Lisez la page Défi Trajets Partagés Bordeaux. Quelle accroche illustre le mieux la persuasion B2 sans ton moralisateur ?'),
        [
          b('Salut Damien ! Toi qui râles tous les matins contre le prix de l’essence et la galère pour te garer près du bureau, j’ai trouvé une appli géniale de trajets partagés entre collègues du même secteur : frais divisés par trois, places réservées juste devant l’entrée et trente jours gratuits pour tester ! Ça te tente ?', 'Salut Damien ! Toi qui râles tous les matins contre le prix de l’essence et la galère pour te garer près du bureau, j’ai trouvé une appli géniale de trajets partagés entre collègues du même secteur : frais divisés par trois, places réservées juste devant l’entrée et trente jours gratuits pour tester ! Ça te tente ?'),
          b('Damien, tu dois vraiment abandonner ta voiture individuelle parce que les trajets quotidiens en solo abîment gravement la planète.', 'Damien, tu dois vraiment abandonner ta voiture individuelle parce que les trajets quotidiens en solo abîment gravement la planète.'),
          b('Bonjour Damien, le site Défi Trajets Partagés Bordeaux relie des salariés vérifiés par courriel professionnel pour diviser les frais par trois.', 'Bonjour Damien, le site Défi Trajets Partagés Bordeaux relie des salariés vérifiés par courriel professionnel pour diviser les frais par trois.'),
          b('Écoute Damien, j’ai lu cette page web et je veux que tu t’inscrives aujourd’hui même sans poser de questions.', 'Écoute Damien, j’ai lu cette page web et je veux que tu t’inscrives aujourd’hui même sans poser de questions.'),
        ],
        {
          timer: 40,
          explain: b('Targets Damien’s exact pain points (fuel costs + parking hassle), frames workplace parking + 1/3 cost + 30-day free trial in warm tu without lecturing!', 'Part de ses soucis réels (essence et stationnement), mise sur places réservées, économie et essai gratuit au tutoiement sans morale.'),
        },
      ),
      hear(
        'Diviser les frais par trois et avoir une place réservée devant la porte, c’est vrai que ça fait rêver… Mais si je prends un vélo partagé sous la pluie ou que mon covoitureur me lâche un soir où je finis tard, je vais regretter ma voiture !',
        b('Which two valid B2 objections did Damien just express?', 'Quelles deux objections sérieuses Damien vient-il de formuler ?'),
        [
          b('Discomfort of cycling in bad weather and fear of being stranded if he works late or someone cancels', 'Inconfort du vélo sous la pluie et crainte d’être bloqué s’il finit tard ou si quelqu’un annule'),
          b('Worry that workplace parking spots are too close to the entrance and free trials cost too much', 'Crainte que les places soient trop proches de l’entrée et que l’essai gratuit soit trop cher'),
          b('Refusal to verify his work email and dislike of all colleagues in Bordeaux', 'Refus de valider son courriel pro et rejet de tous ses collègues à Bordeaux'),
          b('Belief that dividing expenses by three actually multiplies fuel spending', 'Idée que diviser les frais par trois augmente sa dépense d’essence'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('Identifies two realistic operational risks: weather on bike days (« sous la pluie ») and schedule mismatch / late finish (« finis tard / me lâche »).', 'Repère deux réserves pragmatiques : la météo à vélo et le risque de rester bloqué un soir tardif.'),
        },
      ),
      hear(
        'Et puis honnêtement, moi j’aime garder mon indépendance : si je dois récupérer un colis ou passer voir ma sœur après le travail, le covoiturage me bloque toute la semaine.',
        b('What B2 compromise best addresses Damien’s need for errand flexibility?', 'Quel compromis B2 répond le mieux à son besoin de flexibilité pour ses courses ?'),
        [
          b('Tu as tout à fait raison sur les jours chargés ! Justement il n’y a aucun engagement : tu prends ta voiture quand tu as des courses et tu covoitures juste deux ou trois jours calmes par semaine.', 'Tu as tout à fait raison sur les jours chargés ! Justement il n’y a aucun engagement : tu prends ta voiture quand tu as des courses et tu covoitures juste deux ou trois jours calmes par semaine.'),
          b('Organise tes visites familiales uniquement le dimanche pour pouvoir covoiturer cinq jours sur cinq.', 'Organise tes visites familiales uniquement le dimanche pour pouvoir covoiturer cinq jours sur cinq.'),
          b('Si tu gardes ta voiture personnelle deux jours par semaine, le programme perd tout son intérêt.', 'Si tu gardes ta voiture personnelle deux jours par semaine, le programme perd tout son intérêt.'),
          b('Demande simplement à ton collègue conducteur d’attendre quarante minutes devant chez ta sœur.', 'Demande simplement à ton collègue conducteur d’attendre quarante minutes devant chez ta sœur.'),
        ],
        {
          voice: 'm2',
          timer: 30,
          explain: b('Applies smart B2 moderation: nobody has to give up solo driving 100%; combine 2-3 carpool days with solo days whenever errands arise!', 'Réponse nuancée B2 : concilier autonomie les jours d’imprévu et partage ciblé deux ou trois jours par semaine sans tout ou rien.'),
        },
      ),
      mc(
        P.best,
        [
          b('Au fond, le principe est d’alterner librement : voiture partagée quand ton emploi du temps est fixe, vélo les beaux jours, et ta propre voiture quand tu as des imprévus. Rien ne t’enferme !', 'Au fond, le principe est d’alterner librement : voiture partagée quand ton emploi du temps est fixe, vélo les beaux jours, et ta propre voiture quand tu as des imprévus. Rien ne t’enferme !'),
          b('Tu verras vite qu’avec un peu de volonté morale on n’a plus jamais besoin de sa voiture personnelle.', 'Tu verras vite qu’avec un peu de volonté morale on n’a plus jamais besoin de sa voiture personnelle.'),
          b('La plateforme vérifie tous les profils par courriel professionnel dans la zone d’activité.', 'La plateforme vérifie tous les profils par courriel professionnel dans la zone d’activité.'),
          b('Trente jours d’essai gratuit c’est vraiment une offre promotionnelle exceptionnelle en France.', 'Trente jours d’essai gratuit c’est vraiment une offre promotionnelle exceptionnelle en France.'),
        ],
        {
          timer: 30,
          fr: 'Quelle synthèse B2 lève la peur de perdre sa liberté tout en motivant l’essai ?',
          explain: b('Reframes the service as hybrid freedom (« alterner librement », « Rien ne t’enferme ») matching exact ad wording (« covoiturer ou alterner »).', 'Met en avant la liberté d’alterner selon la météo et l’agenda sans enfermement.'),
        },
      ),
      gap(
        P.completeText,
        'J’entends bien que tu ___ à ton indépendance, mais justement tu peux ___ selon la météo et tester ___ jours sans aucun engagement.',
        [['tiennes'], ['alterner'], ['trente']],
        {
          choices: [
            ['tiennes', 'prends', 'conduis'],
            ['alterner', 'interdire', 'perdre'],
            ['trente', 'vingt', 'cinq'],
          ],
          explain: b('Subjunctive « que tu tiennes à », hybrid verb « alterner », and exact flyer trial duration « trente jours ».', 'Subjonctif « que tu tiennes », liberté d’« alterner » et durée exacte de l’essai gratuit.'),
        },
      ),
      ord(
        P.order,
        'Tu peux tester trente jours gratuitement sans aucun engagement !',
        {
          tr: b('You can try it for thirty days free with zero commitment!', 'Tu peux tester trente jours gratuitement sans aucun engagement !'),
          extra: ['vous'],
          explain: b('Zero-risk B2 closing hook: « Tu peux tester trente jours gratuitement sans aucun engagement ! ».', 'Argument final sans risque pour faire basculer un ami hésitant.'),
        },
      ),
      conj(
        'pouvoir',
        b('Present & conditional (building flexible B2 eco-compromises)', 'Présent et conditionnel (proposer des compromis souples B2)'),
        [
          ['tu', 'peux'],
          ['on', 'pourrait'],
          ['tu', 'pourrais'],
          ['nous', 'pouvons'],
          ['ils', 'peuvent'],
        ],
        {
          given: [0, 3],
          explain: b('Conditional « tu pourrais tester deux jours » sounds collaborative rather than prescriptive, avoiding the preachy trap.', 'Le conditionnel « tu pourrais » maintient un ton suggestif et complice plutôt qu’injonctif.'),
        },
      ),
      dict(
        'Cela dit, rien ne t’empêche d’alterner selon tes imprévus professionnels.',
        {
          voice: 'f',
          hint: b('Watch the apostrophes in « t’empêche » and « d’alterner », plus plural « imprévus professionnels ».', 'Attention aux apostrophes « t’empêche », « d’alterner » et au pluriel « imprévus professionnels ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-B Friend Persuasion: Bordeaux Shared Commute Challenge', 'Épreuve notée TEF EO-B : convaincre Damien sur Défi Trajets Partagés'),
        b('Persuade your friend Damien in warm, pragmatic B2 French to test the 30-day workplace commute platform while respecting his comfort, schedule, and autonomy.', 'Convainquez Damien au tutoiement sans ton moralisateur en répondant à ses doutes de confort, de météo, d’imprévus et d’autonomie.'),
        [['Vous', 'f'], ['Damien', 'm']],
        [
          [0, { options: ['Salut Damien ! Toi qui passes vingt minutes à tourner pour trouver une place devant nos bureaux chaque matin, j’ai repéré un programme de trajets partagés dans notre zone d’activité avec places réservées juste à l’entrée et frais divisés par trois. Tu as déjà jeté un œil ?', 'Bonjour Damien, il faut absolument que tu laisses ta voiture au garage pour lutter contre le réchauffement climatique à Bordeaux.', 'Damien, la plateforme Défi Trajets Partagés Bordeaux propose des profils vérifiés et trente jours gratuits sans engagement.'], explain: b('Open warmly in tu with Damien’s parking frustration, concrete time/money savings, and a friendly question.', 'Accroche ciblée sur la galère de stationnement sans sermon écologique ni lecture sèche.') }],
          [1, 'C’est sûr que les places réservées devant la porte font envie… Mais monter avec des gens que je connais à peine et me geler à vélo les jours de pluie, très peu pour moi !', 'Sure, reserved spots right out front sound tempting… Yet riding with people I barely know and freezing on a bike on rainy days is definitely not for me!'],
          [0, { options: ['J’entends bien ta réserve sur les inconnus et la pluie, moi aussi je déteste rouler trempé ! Mais les profils sont vérifiés par courriel pro, et tu alternes librement entre vélo au soleil et voiture quand il pleut.', 'Il existe pourtant des vêtements imperméables très efficaces pour faire du vélo même pendant les grosses averses d’hiver !', 'C’est un petit sacrifice de confort nécessaire si l’on veut devenir un citoyen responsable à Bordeaux.'], explain: b('Validates both doubts calmly, cites verified local workplace peers, and highlights smart weather switching (« alterner librement »).', 'Reconnaît les deux freins, rassure par la vérification pro et valorise l’alternance selon la météo.') }],
          [1, 'Mouais, c’est déjà plus réaliste comme approche. Mais si j’ai des courses à faire ou un rendez-vous après le travail, je suis coincé sans ma propre voiture ?', 'Yeah, that approach is already more realistic. Yet if I have errands or an appointment after work, am I stuck without my own car?'],
          [0, { options: ['Tu as raison de garder ta liberté ! Il n’y a aucun engagement rigide : tu covoitures juste deux ou trois jours calmes par semaine, avec trente jours gratuits pour tester sans risque.', 'Tu n’as qu’à commander toutes tes courses sur internet pour ne plus avoir besoin de ta voiture après le bureau.', 'Si tu prends ta voiture dès que tu as un rendez-vous, tu n’arriveras jamais à changer tes habitudes.'], explain: b('Avoids "all-or-nothing" preaching: combines 2-3 flexible carpool days with full solo-car freedom + 30-day free trial!', 'Évite le tout ou rien : propose deux ou trois jours partagés seulement plus les trente jours d’essai gratuit.') }],
          [1, 'Ah, deux ou trois jours par semaine sans obligation, avec des collègues vérifiés et une place réservée devant la porte ? Vu comme ça, ça ne coûte rien d’essayer pendant les trente jours gratuits !', 'Ah, two or three days a week with no obligation, verified colleagues, and a reserved spot out front? Seen that way, it costs nothing to try for the thirty free days!'],
        ],
      ),
      say(
        'J’entends bien que tu tiennes à ta liberté pour tes imprévus après le bureau, mais justement tu peux alterner deux ou trois jours par semaine et tester trente jours gratuitement sans aucun engagement.',
        b('I understand you value your freedom for unexpected errands after the office, though precisely you can alternate two or three days a week and try thirty days free with zero commitment.', 'J’entends bien que tu tiennes à ta liberté pour tes imprévus après le bureau, mais justement tu peux alterner deux ou trois jours par semaine et tester trente jours gratuitement sans aucun engagement.'),
        { tip: b('Deliver the B2 subjunctive concession smoothly ("que tu tiennes à"), then keep the compromise warm and unforced.', 'Soignez le subjonctif de concession puis insistez avec légèreté sur l’essai gratuit sans engagement.') },
      ),
    ],
    [
      b('Win B2 Section B eco-topics with pragmatic gains (parking, savings, hygiene checks, time saved) and zero guilt-tripping.', 'Réussissez les sujets écologiques B2 par des arguments pragmatiques (budget, place, hygiène, temps) sans jamais culpabiliser.'),
      b('Defuse "all-or-nothing" objections by proposing hybrid flexibility (2-3 days a week, 30-day risk-free trial).', 'Désamorcez le « tout ou rien » grâce aux solutions hybrides (deux ou trois jours par semaine, essai gratuit sans engagement).'),
      b('Anchor every rebuttal in natural B2 concessions: « J’entends bien que (+ subj.) », « Tu as raison sur… », « Cela dit… ».', 'Appuyez chaque réfutation sur une concession B2 fluide : « J’entends bien que », « Tu as raison sur », « Cela dit ».'),
    ],
    [
      ['un bassin d’emploi', b('a local employment zone / business district', 'zone regroupant plusieurs entreprises proches')],
      ['coincé(e) sans voiture', b('stranded / stuck without a car', 'bloqué pour ses déplacements personnels')],
      ['alterner librement', b('to alternate freely / mix options', 'choisir chaque jour le mode le plus pratique')],
      ['diviser les frais par trois', b('to cut costs to a third', 'réduire très fortement sa dépense mensuelle')],
      ['un essai sans engagement', b('a no-commitment free trial', 'test libre que l’on peut arrêter à tout moment sans frais')],
    ],
  ),
];

export default lessons;
