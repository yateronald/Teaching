import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, culture, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Moving to or testing for Canada and Québec starts with everyday practical French: housing classifieds, winter notices, municipal services, and polite TEF Section A phone enquiries. At A2 level, master authentic Canadian and Québec vocabulary alongside crisp, polite questions and short everyday replies.',
    'Vivre au Canada ou au Québec — et réussir le TEF A2 — commence par le français pratique du quotidien : petites annonces immobilières, avis municipaux d’hiver, services locaux et appels de section A. Au niveau A2, maîtrisez ce lexique concret ainsi que les questions polies et messages courts.',
  ),
  outcomes: [
    b('Decode Québec and Canadian housing ads, transit notices, and community flyers', 'Comprendre les petites annonces de logement, avis municipaux et dépliants au Québec'),
    b('Ask clear, polite questions during TEF Oral Section A information calls', 'Poser des questions claires et polies lors de la section A orale du TEF'),
    b('Recognise common Québec everyday terms alongside standard Canadian French', 'Reconnaître les mots usuels du quotidien québécois et canadien'),
    b('Write short, practical A2 replies to ads, landlords, and local clubs', 'Rédiger des réponses courtes et justes à une annonce, un propriétaire ou un club'),
  ],
};

const AD_LOGEMENT: Doc = {
  look: 'ad',
  title: b('À louer – Montréal (Rosemont)', 'À louer – Montréal (Rosemont)'),
  text: 'Beau 3 ½ lumineux au 2e étage, disponible le 1er juillet.\n• Chauffé, eau chaude incluse (électricité non comprise)\n• Entrée laveuse-sécheuse et grand balcon\n• À 5 min du métro Beaubien | Loyer : 1 350 $/mois\nPas d’animaux. Enquête de crédit demandée. Visites samedi de 10 h à 14 h.',
};

const NOTICE_HIVER: Doc = {
  look: 'notice',
  title: b('Ville de Québec – Opération déneigement', 'Ville de Québec – Opération déneigement'),
  text: 'AVIS AUX RÉSIDENTES ET RÉSIDENTS\nEn raison de la tempête de neige, le stationnement dans la rue est interdit ce soir de 21 h à 7 h.\nLes véhicules restés sur place seront remorqués aux frais du propriétaire.\nUtilisez les parcs de stationnement municipaux gratuits dès 19 h.',
};

const C = 'tef2-a2-canada-essentials';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef2-a2-quebec-adverts', 'tef2-a2-petites-annonces-quebec'],
    b('Decoding Canada & Québec adverts', 'Comprendre petites annonces et avis'),
    b('Read apartment listings, winter municipal notices, and local flyers accurately at A2 level.', 'Lire sans erreur les annonces de logement, avis de déneigement et dépliants locaux au niveau A2.'),
    [
      b('Understand Québec room counts (3 ½, 4 ½) and included utilities (chauffé, éclairé)', 'Comprendre les formats de logement (3 ½, 4 ½) et les charges incluses'),
      b('Catch key conditions, deadlines, and fees in municipal notices', 'Repérer conditions, délais et tarifs dans les avis municipaux'),
      b('Match Canadian everyday vocabulary with standard French equivalents', 'Associer les termes courants du Québec à leur équivalent courant'),
    ],
    13,
    [
      exam(
        b('How TEF A2 tests practical documents', 'Comment le TEF A2 évalue les documents pratiques'),
        b(
          'In TEF Compréhension Écrite Section A, short ads and notices check **exact facts**, not vague ideas: **What is included? Who can apply? What is forbidden? When does the deadline end?** Always read the small line at the bottom—that is where the extra fee, restriction (*pas d’animaux*), or proof of address hides!',
          'En section A du TEF, les annonces et avis vérifient des **faits précis** : **Qu’est-ce qui est inclus ? Qui peut s’inscrire ? Qu’est-ce qui est interdit ? Quelle est la date limite ?** Lisez toujours la dernière ligne : c’est souvent là que se cache un supplément, une interdiction (*pas d’animaux*) ou un justificatif demandé !',
        ),
      ),
      culture(
        b('Understanding 3 ½, chauffé and éclairé in Québec', 'Comprendre 3 ½, chauffé et éclairé au Québec'),
        b(
          'In Québec housing ads, a **3 ½** means **1 closed bedroom + living room + kitchen + bathroom** (the `½` counts the bathroom); a **4 ½** has **2 bedrooms**. **Chauffé** = heating included; **éclairé** = electricity included; **entrée laveuse-sécheuse** = hookups for your own washer and dryer.',
          'Dans les annonces au Québec, un **3 ½** compte **1 chambre fermée + salon + cuisine + salle de bain** (le `½` désigne la salle de bain) ; un **4 ½** possède **2 chambres**. **Chauffé** = chauffage compris ; **éclairé** = électricité incluse ; **entrée laveuse-sécheuse** = branchements pour vos appareils.',
        ),
      ),
      flash(
        b('Québec & Canada daily life vocabulary', 'Vocabulaire pratique Canada et Québec'),
        [
          ['un logement 3 ½', b('a 1-bedroom apartment', 'appartement avec une chambre fermée')],
          ['chauffé, éclairé', b('heat and electricity included', 'chauffage et électricité compris dans le loyer')],
          ['le déneigement', b('snow clearing / plowing', 'enlèvement de la neige sur les rues')],
          ['être remorqué', b('to be towed away', 'être enlevé par une dépanneuse')],
          ['un dépanneur', b('a corner convenience store', 'petite épicerie ouverte tard')],
        ],
      ),
      doc(
        AD_LOGEMENT,
        b('According to the ad, which statement is true?', 'D’après l’annonce, quelle information est exacte ?'),
        [
          b('Heating and hot water are included, but tenants pay electricity separately.', 'Le chauffage et l’eau chaude sont inclus, mais l’électricité reste à payer.'),
          b('The apartment has three bedrooms and allows small dogs.', 'Le logement compte trois chambres et accepte les petits chiens.'),
          b('Electricity is free and visits happen on Sunday morning.', 'L’électricité est comprise et les visites ont lieu le dimanche matin.'),
          b('A washer and dryer are already installed inside the flat.', 'La laveuse et la sécheuse sont déjà fournies dans le logement.'),
        ],
        {
          explain: b('« Chauffé, eau chaude incluse (électricité non comprise) » and « entrée laveuse-sécheuse » (hookups only).', 'Chauffage et eau chaude sont compris, l’électricité est exclue et seule l’entrée (branchement) est prévue.'),
        },
      ),
      doc(
        NOTICE_HIVER,
        b('Where may residents park free of charge tonight starting at 7 p.m.?', 'Où les habitants peuvent-ils garer leur voiture gratuitement ce soir dès 19 h ?'),
        [
          b('In municipal parking lots', 'Dans les parcs de stationnement municipaux'),
          b('Along quiet residential side streets', 'Dans les petites rues résidentielles'),
          b('In front of their apartment building after 9 p.m.', 'Devant leur immeuble après 21 h'),
          b('At the towing depot until 7 a.m.', 'À la fourrière municipale jusqu’à 7 h'),
        ],
        {
          explain: b('Street parking is banned 9 p.m.–7 a.m.; free municipal parking lots open at 7 p.m.', 'Le stationnement sur rue est interdit de 21 h à 7 h ; les stationnements municipaux gratuits ouvrent dès 19 h.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le loyer', b('monthly rent', 'somme payée chaque mois pour louer')],
          ['le bail', b('lease / rental contract', 'contrat de location du logement')],
          ['la preuve de résidence', b('proof of address', 'document montrant où l’on habite')],
          ['la fin de semaine', b('the weekend (Québec)', 'le samedi et le dimanche')],
        ],
      ),
      sort(
        b('Sort into Included / Allowed or Extra cost / Forbidden in AD_LOGEMENT.', 'Classez selon l’annonce : inclus / autorisé ou en supplément / interdit.'),
        [b('Included / Allowed', 'Inclus / Autorisé'), b('Extra cost / Forbidden', 'En supplément / Interdit')],
        [
          ['Le chauffage', 0],
          ['L’électricité', 1],
          ['L’eau chaude', 0],
          ['Les animaux domestiques', 1],
          ['Un grand balcon', 0],
        ],
      ),
      gap(
        P.completeText,
        'Ce soir, il faut ___ sa voiture avant 21 h pour faciliter le ___ ; sinon, elle sera ___ à vos frais.',
        [['déplacer'], ['déneigement'], ['remorquée']],
        {
          choices: [
            ['déplacer', 'vendre', 'laver'],
            ['déneigement', 'bail', 'loyer'],
            ['remorquée', 'louée', 'chauffée'],
          ],
          explain: b('Move (déplacer) the car before snow clearing (déneigement), or it will be towed (remorquée).', 'Il faut déplacer la voiture pour le déneigement, sinon elle est remorquée.'),
        },
      ),
      ord(
        P.order,
        'L’eau chaude est incluse, mais l’électricité reste à votre charge.',
        {
          tr: b('Hot water is included, while electricity remains your responsibility.', 'L’eau chaude est incluse, mais l’électricité reste à votre charge.'),
          extra: ['gratuite'],
          explain: b('L’eau chaude est incluse, + mais + l’électricité reste à votre charge.', 'L’eau chaude est incluse, mais l’électricité reste à votre charge.'),
        },
      ),
    ],
    [
      b('In Québec, a 3 ½ has 1 bedroom; chauffé = heating included, éclairé = electricity included.', 'Au Québec, un 3 ½ compte 1 chambre ; chauffé = chauffage compris, éclairé = électricité comprise.'),
      b('Read the fine print of every TEF notice for exclusions, deadlines, and extra fees.', 'Lisez toujours les dernières lignes d’un avis pour repérer exclusions, dates limites et frais.'),
      b('Learn everyday Canadian terms: déneigement, dépanneur, fin de semaine, preuve de résidence.', 'Maîtrisez les mots courants au Canada : déneigement, dépanneur, fin de semaine, preuve de résidence.'),
    ],
    [
      ['chauffé / éclairé', b('heat / electricity included', 'chauffage et électricité compris')],
      ['un bail', b('a lease', 'contrat de location')],
      ['le déneigement', b('snow clearing', 'nettoyage de la neige')],
      ['remorquer', b('to tow', 'enlever un véhicule mal garé')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef2-a2-section-a-questions', 'tef2-a2-questions-section-a'],
    b('Asking clear Section A questions', 'Poser les bonnes questions en section A'),
    b('Phone an advertiser or community desk and ask clear, polite A2 questions to check every detail.', 'Appeler un annonceur ou un guichet et poser des questions claires et polies pour vérifier chaque détail.'),
    [
      b('Open a TEF Oral Section A phone call politely using vous', 'Ouvrir poliment un appel de section A orale avec le vouvoiement'),
      b('Ask 8–10 varied practical questions using Est-ce que and question words', 'Poser 8 à 10 questions pratiques variées avec Est-ce que et les mots interrogatifs'),
      b('Confirm dates, prices, equipment, and conditions naturally', 'Vérifier horaires, tarifs, matériel et conditions avec naturel'),
    ],
    13,
    [
      exam(
        b('How TEF Oral Section A works (5 minutes)', 'Déroulement de la section A orale du TEF (5 minutes)'),
        b(
          'You receive a short real-world advert (a room to rent, a skating class, a part-time job, a winter coat for sale). You play someone calling for information and must ask **about ten clear questions** in five minutes. Use **vous**, greet politely, group questions logically (**price → schedule → conditions → visit**), and thank the caller at the end.',
          'Vous recevez une petite annonce réelle (chambre à louer, cours de patinage, emploi, manteau d’hiver). Vous appelez pour obtenir des renseignements et devez poser **environ dix questions claires** en cinq minutes. Employez **vous**, saluez poliment, classez vos questions (**prix → horaire → conditions → rendez-vous**) et remerciez avant de raccrocher.',
        ),
      ),
      tip(
        b('Five high-utility Section A question starters', 'Cinq débuts de questions ultra-utiles en section A'),
        b(
          'Keep these templates ready so you never freeze:\n• **Est-ce que [le tarif / le stationnement] est inclus ?**\n• **Pourriez-vous me préciser [les horaires / l’adresse exacte] ?**\n• **Faut-il apporter [son matériel / une pièce d’identité] ?**\n• **Y a-t-il un rabais pour [les étudiants / les familles] ?**\n• **À quelle heure puis-je [passer / visiter] ?**',
          'Gardez ces cinq modèles en tête pour enchaîner sans bloquer :\n• **Est-ce que [le tarif / le stationnement] est compris ?**\n• **Pourriez-vous me préciser [les horaires / l’adresse exacte] ?**\n• **Faut-il apporter [son matériel / une preuve d’adresse] ?**\n• **Y a-t-il un rabais pour [les étudiants / les familles] ?**\n• **À quelle heure est-ce que je peux [passer / visiter] ?**',
        ),
      ),
      flash(
        b('Polite Section A call phrases', 'Formules polies pour la section A'),
        [
          ['Je vous appelle au sujet de…', b('I am calling about…', 'Je téléphone concernant…')],
          ['Pourriez-vous me préciser… ?', b('Could you clarify / tell me…?', 'Pouvez-vous m’indiquer précisément… ?')],
          ['un rabais (Québec) / une réduction', b('a discount', 'baisse de prix accordée à certains')],
          ['Faut-il s’inscrire à l’avance ?', b('Do I need to register in advance?', 'Est-il nécessaire de réserver avant ?')],
          ['Quels documents dois-je apporter ?', b('Which documents must I bring?', 'Quels papiers faut-il présenter ?')],
        ],
      ),
      mc(
        P.best,
        [
          'Bonjour, j’ai vu votre annonce pour le cours de patinage. Pourriez-vous me préciser s’il reste encore des places pour mardi soir ?',
          'Salut ! Tu as encore des places pour patiner mardi ou c’est complet ?',
          'Je veux m’inscrire au patinage tout de suite, donnez-moi le prix.',
          'Excusez-moi, pourquoi le cours pour non-résident coûte plus cher ?',
        ],
        {
          fr: 'Vous appelez le centre communautaire Saint-Laurent (CLUB_FLYER). Quelle entrée en matière convient au TEF Section A ?',
          explain: b('Polite greeting + reference to the ad + vous + indirect polite question earns top interaction marks.', 'Salutation polie, mention de l’annonce, vouvoiement et question polie posent d’emblée le bon ton.'),
        },
      ),
      gap(
        P.completeText,
        'Bonjour madame, je vous appelle au ___ de votre annonce. Est-ce que la location des patins est ___ dans le tarif, ou ___ payer un supplément sur place ?',
        [['sujet'], ['comprise'], ['faut-il']],
        {
          choices: [
            ['sujet', 'cause', 'prix'],
            ['comprise', 'fermée', 'interdite'],
            ['faut-il', 'a-t-il', 'est-ce'],
          ],
          explain: b('au sujet de = regarding; comprise = included; faut-il + infinitive = is it necessary to.', 'On dit « au sujet de », « être comprise dans le tarif » et « faut-il payer ».'),
        },
      ),
      ord(
        P.order,
        'Y a-t-il un rabais si on s’inscrit pour toute l’année ?',
        {
          tr: b('Is there a discount if one registers for the whole year?', 'Y a-t-il un rabais si on s’inscrit pour toute l’année ?'),
          extra: ['quel'],
          explain: b('Y a-t-il un rabais + si on s’inscrit + pour toute l’année ?', 'Question fermée avec « Y a-t-il… » + condition au présent.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le tarif résident', b('resident rate', 'prix réservé aux habitants du quartier')],
          ['sur place', b('on site / in person', 'directement au centre ou au guichet')],
          ['en cas d’absence', b('in case of absence', 'si l’on ne peut pas venir')],
          ['un créneau horaire', b('a time slot', 'plage de jours et d’heures')],
        ],
      ),
      dlg(
        b('TEF Section A call – Skating class enquiry', 'TEF Section A – Appel pour le cours de patinage'),
        b('You call the Centre communautaire Saint-Laurent (CLUB_FLYER) to ask about the adult skating session.', 'Vous appelez le Centre communautaire Saint-Laurent pour vous renseigner sur le cours de patinage.'),
        [['Réceptionniste', 'f'], ['Vous', 'm']],
        [
          [0, 'Centre communautaire Saint-Laurent, bonjour ! Que puis-je faire pour vous ?', 'Saint-Laurent Community Centre, hello! How may I help you?'],
          [1, {
            options: [
              'Bonjour madame, je vous appelle au sujet du cours de patinage pour adultes. Est-ce qu’il convient aux vrais débutants ?',
              'Allô, tu peux me dire si je vais tomber sur la glace ?',
              'Bonjour, combien ça coûte ? Je n’ai pas lu le dépliant.',
            ],
            explain: b('Politely state why you are calling and ask a question that goes beyond what is already printed.', 'Précisez l’objet de l’appel et posez une question utile qui complète l’affiche.'),
          }],
          [0, 'Oui, tout à fait, un moniteur encadre le groupe débutant. Avez-vous vos propres patins ?', 'Yes, absolutely, an instructor guides the beginner group. Do you have your own skates?'],
          [1, {
            options: [
              'Non, justement : la location à huit dollars est-elle garantie à chaque séance, et dois-je aussi apporter un casque ?',
              'Non, je n’ai pas de patins, merci, au revoir.',
              'Oui, le dépliant dit que ça coûte huit dollars, pourquoi vous me demandez ça ?',
            ],
            explain: b('Use the printed detail (8 $) to ask a smart follow-up about availability and required gear (un casque).', 'Appuyez-vous sur le détail lu (8 $) pour vérifier la disponibilité et le port du casque.'),
          }],
          [0, 'Le port du casque est obligatoire et prêté gratuitement. N’oubliez pas votre preuve de résidence avant le 15 janvier !', 'Wearing a helmet is mandatory and loaned free of charge. Don’t forget your proof of address before January 15!'],
          [1, {
            options: [
              'Parfait ! Est-ce qu’un bail ou une facture d’électricité récente est accepté comme preuve, et comment puis-je régler les frais ?',
              'D’accord, je vais voir plus tard si j’ai le temps.',
              'Je préfère payer zéro dollar si possible.',
            ],
            explain: b('Great A2 closing move: confirm accepted proof documents and payment methods clearly.', 'Très bon réflexe A2 : vérifier les justificatifs acceptés et les modes de paiement.'),
          }],
        ],
      ),
    ],
    [
      b('Always open Section A calls with polite vous + « Je vous appelle au sujet de… ».', 'Ouvrez chaque appel de section A avec le vouvoiement et « Je vous appelle au sujet de… ».'),
      b('Ask questions that clarify details NOT already answered on the flyer (level, gear, payment).', 'Posez des questions qui complètent l’affiche (niveau, équipement, mode de paiement).'),
      b('Organise your questions logically from schedule and price to documents and booking.', 'Enchaînez vos questions dans un ordre clair : horaire, prix, conditions puis inscription.'),
    ],
    [
      ['au sujet de', b('regarding / about', 'à propos de')],
      ['un rabais', b('a discount (Québec/CA)', 'une réduction de prix')],
      ['sur place', b('on site', 'directement sur le lieu')],
      ['être compris(e)', b('to be included', 'faire partie du tarif')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef2-a2-everyday-messages', 'tef2-a2-messages-quotidiens'],
    b('Everyday replies & practical messages', 'Messages pratiques et réponses du quotidien'),
    b('Write clear, polite A2 messages to landlords, neighbours, or community centres across Canada and Québec.', 'Rédiger des courriels ou messages A2 clairs et polis à un propriétaire, un voisin ou un club local.'),
    [
      b('Choose the right greeting and sign-off for local housing and service messages', 'Choisir la bonne formule d’appel et de clôture pour un logement ou un service'),
      b('State availability, ask 2–3 clear questions, and give contact details accurately', 'Indiquer ses disponibilités, poser 2 ou 3 questions claires et laisser ses coordonnées'),
      b('Write a complete 65–95 word A2 apartment enquiry message', 'Rédiger un message complet de 65 à 95 mots pour demander une visite de logement'),
    ],
    13,
    [
      card(
        b('Anatomy of a clean A2 enquiry email (65–95 words)', 'Structure d’un message pratique A2 (65–95 mots)'),
        b(
          'When replying to an advert by email or SMS in Canada/Québec, follow four crisp steps:\n1. **Polite greeting**: *Bonjour Madame / Monsieur,*\n2. **Why you write + brief intro**: *Je vous écris au sujet du 3 ½ à Rosemont. Je travaille dans le quartier et je cherche un logement calme.*\n3. **2–3 practical questions + availability**: *Je suis disponible samedi matin vers 10 h 30. Est-ce que le stationnement pour vélo est possible ?*\n4. **Polite closing**: *Merci d’avance pour votre réponse. Cordialement, [Prénom Nom].*',
          'Pour répondre à une annonce au Canada ou au Québec, suivez quatre étapes simples :\n1. **Salutation polie** : *Bonjour Madame / Monsieur,*\n2. **Objet + brève présentation** : *Je vous écris au sujet du 3 ½ à Rosemont. Je travaille près du métro et je cherche un logement calme.*\n3. **2–3 questions + disponibilités** : *Je suis disponible samedi matin vers 10 h 30. Y a-t-il un espace pour ranger un vélo ?*\n4. **Clôture claire** : *Merci d’avance pour votre retour. Cordialement, [Prénom Nom].*',
        ),
      ),
      trap(
        b('Avoid mixing tu and vous in the same message!', 'Ne mélangez jamais « tu » et « vous » dans le même message !'),
        b(
          'Even if a Québec flyer sounds friendly, keep **vous** throughout your reply to a landlord, employer, or sports desk: *« Est-ce que **vous** pouvez me confirmer… ? »* Switching to *« Dis-moi… »* at the end breaks A2 register consistency.',
          'Même si une annonce paraît chaleureuse, gardez le **vous** du début à la fin avec un propriétaire, un employeur ou un club : *« Est-ce que **vous** pouvez me confirmer… ? »* Passer soudainement à *« Dis-moi… »* casse la cohérence du registre A2.',
        ),
      ),
      flash(
        b('Practical email & message connectors', 'Mots utiles pour vos messages A2'),
        [
          ['Je vous écris au sujet de…', b('I am writing to you about…', 'Objet clair dès la première ligne')],
          ['être disponible', b('to be available', 'être libre à un moment précis')],
          ['un logement non-fumeur', b('a non-smoking unit', 'appartement où il est interdit de fumer')],
          ['un justificatif de revenus', b('proof of income', 'document montrant son salaire')],
          ['Dans l’attente de votre réponse', b('Looking forward to your reply', 'Formule polie avant de signer')],
        ],
      ),
      mc(
        P.best,
        [
          'Je reste joignable par courriel ou par téléphone au 514-555-0148 après 17 h.',
          'Appelle-moi vite quand tu as le temps, bisous.',
          'Voici mon numéro, ne me téléphonez pas le matin merci.',
          'Répondez vite s’il vous plaît parce que j’en ai vraiment besoin aujourd’hui.',
        ],
        {
          fr: 'Quelle phrase indique vos coordonnées de manière polie et naturelle à la fin d’un message ?',
          explain: b('« Je reste joignable par courriel ou par téléphone… » is natural, polite, and fits A2 perfectly.', '« Je reste joignable par courriel ou par téléphone… » est clair, poli et très naturel.'),
        },
      ),
      sort(
        b('Sort into Useful for an apartment enquiry or Unsuitable / Off-topic.', 'Classez : utile pour demander une visite de logement ou inadapté.'),
        [b('Useful for flat enquiry', 'Utile pour une demande de visite'), b('Unsuitable / Off-topic', 'Inadapté / Hors sujet')],
        [
          ['Indiquer sa date d’emménagement souhaitée', 0],
          ['Préciser que l’on n’a pas d’animaux ni de cigarette', 0],
          ['Demander la couleur exacte des rideaux du voisin', 1],
          ['Proposer deux créneaux précis pour visiter', 0],
          ['Tutoyer le propriétaire dès la deuxième phrase', 1],
        ],
      ),
      gap(
        P.completeText,
        'Bonjour Madame, je suis très ___ par votre appartement. Je suis ___ samedi entre 10 h et midi pour le ___.',
        [['intéressé'], ['disponible'], ['visiter']],
        {
          choices: [
            ['intéressé', 'occupé', 'fatigué'],
            ['disponible', 'tardif', 'ouvert'],
            ['visiter', 'payer', 'quitter'],
          ],
          explain: b('intéressé par = interested in; disponible = available; visiter = view the flat.', 'On écrit : intéressé par, disponible samedi, pour le visiter.'),
        },
      ),
      ord(
        P.order,
        'Merci d’avance pour votre réponse et bonne fin de journée.',
        {
          tr: b('Thank you in advance for your reply and have a good rest of the day.', 'Merci d’avance pour votre réponse et bonne fin de journée.'),
          extra: ['bonjour'],
          explain: b('Merci d’avance + pour votre réponse + et bonne fin de journée.', 'Formule chaleureuse et très courante au Canada et au Québec.'),
        },
      ),
      write(
        b('Capstone: Write a reply to the Rosemont apartment ad (65–95 words)', 'Défi final : répondre à l’annonce de Rosemont (65–95 mots)'),
        b('Reply by email to the Rosemont 3 ½ ad (AD_LOGEMENT): introduce yourself briefly (no pets, quiet tenant), state your preferred Saturday visit time, ask two clear questions (e.g. average monthly electricity cost and bike storage), and close politely.', 'Répondez par courriel à l’annonce du 3 ½ à Rosemont : présentez-vous brièvement (sans animaux, personne calme), proposez une heure de visite samedi, posez deux questions précises (coût moyen d’électricité, rangement pour vélo) et signez poliment (65–95 mots).'),
        65,
        95,
        [
          b('Consistent vous address with polite greeting and sign-off', 'Vouvoiement suivi, appel poli et formule de clôture'),
          b('Clear personal info + Saturday visit window', 'Présentation brève + créneau précis pour samedi'),
          b('Two clear practical questions within 65–95 words', 'Deux questions pratiques claires entre 65 et 95 mots'),
        ],
        'Bonjour,\n\nJe vous écris au sujet de votre 3 ½ lumineux à louer dans Rosemont dès le 1er juillet. Je travaille à temps plein près du métro Beaubien, je suis non-fumeur et je n’ai pas d’animaux. Je peux fournir une preuve de revenus et des références pour l’enquête de crédit.\n\nJe suis disponible samedi à 10 h 30 pour visiter le logement. Avant ma visite, pourriez-vous m’indiquer le coût moyen de l’électricité en hiver et s’il y a un espace sécurisé pour garer un vélo ?\n\nMerci d’avance pour votre réponse.\n\nCordialement,\nSamir Haddad',
        {
          phrases: ['Je vous écris au sujet de…', 'Je suis disponible samedi…', 'pourriez-vous m’indiquer…', 'Merci d’avance…'],
        },
      ),
    ],
    [
      b('Keep every enquiry brief and logical: who you are, when you can visit, and two clear questions.', 'Restez bref et ordonné : qui vous êtes, vos disponibilités et deux questions claires.'),
      b('Maintain vous consistently from Bonjour to Cordialement.', 'Gardez le vouvoiement du début à la fin du message.'),
      b('Mention required documents early (preuve de revenus, références) to sound reliable.', 'Mentionnez vos justificatifs (revenus, références) pour rassurer le propriétaire.'),
    ],
    [
      ['être joignable', b('to be reachable', 'pouvoir être contacté')],
      ['non-fumeur', b('non-smoking', 'qui ne fume pas')],
      ['un justificatif', b('a supporting document', 'pièce officielle qui prouve un fait')],
      ['cordialement', b('kind regards / sincerely', 'formule de politesse courante')],
    ],
  ),
];

export default lessons;
