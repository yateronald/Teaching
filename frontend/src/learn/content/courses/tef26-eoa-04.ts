import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Prepare for TEF Expression Orale Section A at B1 level on guided travel packages, cultural circuits, and eco-stays. Master non-repetitive formal questions (conditional stems, inversion, Qu’en est-il de… ?) to uncover hidden fees, cancellation rules, accessibility, dietary options, and group sizes during a realistic 5-minute phone call.',
    'Préparez l’expression orale section A du TEF au niveau B1 sur les voyages organisés, circuits culturels et éco-séjours. Maîtrisez des questions formelles variées (conditionnel, inversion, Qu’en est-il de… ?) pour vérifier frais cachés, annulation, accessibilité, régimes alimentaires et taille des groupes en 5 minutes.',
  ),
  outcomes: [
    b('Rotate 5+ formal B1 question stems without repeating est-ce que during 5-minute travel calls', 'Alterner au moins cinq tournures B1 formelles sans répéter est-ce que durant un appel voyage'),
    b('Uncover hidden surcharges (tourist tax, single supplements, transfers, gear rental)', 'Débusquer les frais cachés : taxe de séjour, supplément chambre seule, navettes et location'),
    b('Probe cancellation policies, weather backups, group caps, and reduced-mobility accessibility', 'Vérifier politique d’annulation, plan en cas de mauvais temps, taille du groupe et accessibilité'),
    b('Use B1 reformulation and natural reactions to handle multi-clause spoken replies smoothly', 'Reformuler et réagir avec aisance face aux réponses détaillées de l’agent de voyage'),
  ],
};

const DOC_AD_ECO_GASPESIE: Doc = {
  look: 'ad',
  title: b('Petite annonce : Éco-séjour en Gaspésie', 'Petite annonce : Éco-séjour en Gaspésie'),
  text: 'ÉCO-SÉJOUR EN GASPÉSIE - 4 jours entre mer et forêt.\nHébergement en yourte solaire, découvertes locales et randonnées guidées.\nDéparts organisés en juillet et en août.\nRenseignements et réservations par téléphone.',
};

const DOC_AD_VELO_LOIRE: Doc = {
  look: 'ad',
  title: b('Petite annonce : Circuit à vélo - Châteaux de la Loire', 'Petite annonce : Circuit à vélo - Châteaux de la Loire'),
  text: 'CIRCUIT À VÉLO - Châteaux de la Loire (5 jours / 4 nuits).\nHôtels de charme 3 étoiles, transport des bagages entre chaque étape.\nAccompagnement par un guide francophone passionné.\nContactez notre agence pour tous les détails.',
};

const DOC_AD_FJORD_CHARLEVOIX: Doc = {
  look: 'ad',
  title: b('Petite annonce : Croisière & Séjour nature (Charlevoix)', 'Petite annonce : Croisière & Séjour nature (Charlevoix)'),
  text: 'SÉJOUR NATURE & CROISIÈRE AU SAGUENAY (Charlevoix).\nExcursion en bateau silencieux à propulsion hybride, observation des baleines.\nCommentaires en direct par un guide naturaliste à bord.\nAppelez notre billetterie avant de réserver.',
};

const DOC_AD_PROVENCE_TERROIR: Doc = {
  look: 'ad',
  title: b('Petite annonce : Week-end terroir en Provence', 'Petite annonce : Week-end terroir en Provence'),
  text: 'WEEK-END GASTRONOMIQUE EN PROVENCE - 2 jours d’authenticité.\nVisite de domaines oléicoles, atelier de cuisine provençale.\nDeux nuitées en maison d’hôtes de caractère.\nInformations pratiques sur simple appel téléphonique.',
};

const DOC_EXAM_JURA_ECOLODGE: Doc = {
  look: 'ad',
  title: b('Annonce type TEF : Éco-séjour dans le Jura', 'Annonce type TEF : Éco-séjour dans le Jura'),
  text: 'ÉCO-SÉJOUR DANS LE JURA - Randonnée et artisanat (4 jours / 3 nuits).\nChalets en bois certifiés basse consommation, repas de producteurs locaux.\nSorties accompagnées proposées toute l’année.\nAppelez notre équipe pour préparer votre venue.',
};

const C = 'tef26-eoa-04';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eoa-04-l1-b1-question-stems-hidden-fees', 'tef26-eoa-04-l1-tournures-b1-et-frais-caches'],
    b('B1 question stems & uncovering hidden fees', 'Tournures B1 variées et dépistage des frais cachés'),
    b('Move to solid B1 register on travel ads by varying interrogative stems and spotting unstated surcharges early.', 'Adopter un registre B1 fluide sur les annonces de voyage en variant les tournures et en repérant les frais non inclus.'),
    [
      b('Understand TEF Section A B1 expectations: zero repetitive stems, probing deeper than price/date', 'Comprendre les critères B1 en section A : aucune répétition mécanique et questions approfondies'),
      b('Probe hidden travel costs: single supplements, tourist taxes, transfers, and activity tickets', 'Vérifier les frais cachés : supplément individuel, taxe de séjour, navettes et entrées'),
      b('Rotate conditional requests, noun inversions, and Qu’en est-il de… ? smoothly', 'Alterner formules au conditionnel, inversions et « Qu’en est-il de… ? » avec aisance'),
    ],
    12,
    [
      exam(
        b('TEF EO Section A (B1): Probing Travel & Eco-Stay Ads', 'TEF EO Section A (B1) : voyages organisés et éco-séjours'),
        b(
          'At **B1 / NCLC 6-7**, simply asking *Quel est le prix ?* and *C’est quand ?* is not enough. Examiners expect **varied grammatical structures** across ~10 questions and **deeper practical curiosity**: **hidden surcharges**, **cancellation/refund windows**, **group size**, **accessibility**, **station transfers**, and **dietary/eco standards**.',
          'Au niveau **B1 (NCLC 6-7)**, demander seulement le prix et la date ne suffit plus. Le jury évalue la **variété syntaxique** sur vos 10 questions et votre **précision pratique** : **frais supplémentaires**, **conditions d’annulation**, **taille du groupe**, **accessibilité**, **transferts depuis la gare** et **régimes alimentaires**.',
        ),
      ),
      card(
        b('Five B1 stems so you never repeat a question frame', 'Cinq structures B1 pour ne jamais répéter la même phrase'),
        b(
          'Swap between these five crisp B1 stems as you inquire about an eco-stay or guided tour:',
          'Alternez ces cinq structures B1 naturelles lors d’un appel pour un séjour ou une excursion :',
        ),
        {
          ex: [
            ['Le tarif annoncé inclut-il l’ensemble des repas et des randonnées guidées ?', b('Does the advertised rate include all meals and guided hikes?', 'Inversion nominale soutenue avec « inclut-il ».')],
            ['Auriez-vous l’amabilité de me préciser s’il existe des frais supplémentaires à prévoir ?', b('Would you kindly clarify whether any extra fees should be expected?', 'Formule très polie au conditionnel.')],
            ['Qu’en est-il du transport depuis la gare la plus proche ?', b('What about transportation from the nearest train station?', 'Transition B1 élégante sans répéter un verbe lourd.')],
          ],
        },
      ),
      flash(
        b('Essential B1 travel-inquiry vocabulary', 'Vocabulaire B1 des séjours et tarifs'),
        [
          ['des frais cachés', b('hidden fees / surcharges', 'coûts supplémentaires absents du tarif de base')],
          ['la pension complète', b('full board (all three daily meals)', 'hébergement avec petit-déjeuner, déjeuner et dîner')],
          ['un supplément chambre seule', b('a single-room supplement', 'majoration payée si l’on voyage sans partager la chambre')],
          ['la taxe de séjour', b('local tourist tax', 'petite taxe municipale par nuitée non toujours incluse')],
          ['un transfert en navette', b('shuttle transfer', 'transport organisé entre la gare ou l’aéroport et le lieu du séjour')],
          ['le tout compris', b('all-inclusive package', 'formule incluant transport, hébergement, repas et activités')],
        ],
      ),
      doc(
        DOC_AD_ECO_GASPESIE,
        b('Analyze this Gaspésie eco-stay ad. Which question targets crucial MISSING financial & inclusion details?', 'Analysez cette annonce d’éco-séjour en Gaspésie. Quelle question vise les détails financiers et inclus absents ?'),
        [
          b('What is the total rate per person, and does it include meals, park entry fees, and station transfers?', 'Quel est le tarif total par personne et inclut-il les repas, l’accès au parc et les navettes ?'),
          b('Is accommodation in solar yurts between the sea and forest?', 'L’hébergement se fait-il bien en yourte solaire entre mer et forêt ?'),
          b('Do departures take place during July and August?', 'Les départs ont-ils lieu en juillet et en août ?'),
          b('How many days does the Gaspésie eco-stay last?', 'Combien de jours dure cet éco-séjour en Gaspésie ?'),
        ],
        {
          timer: 35,
          explain: b('Solar yurts, sea/forest setting, July/August departures, and 4-day length are stated; total price, meals, park fees, and transfers are missing!', 'Yourtes solaires, cadre, juillet-août et durée de 4 jours sont déjà mentionnés ; prix, repas, accès et transport manquent.'),
        },
      ),
      hear(
        'Le séjour revient à huit cent quarante dollars par personne en chambre double, mais attention : les déjeuners pique-nique et les droits d’entrée du parc national restent à votre charge.',
        b('What hidden costs did the travel advisor just disclose?', 'Quels frais non compris la conseillère vient-elle de révéler ?'),
        [
          b('Picnic lunches and national park entry fees are excluded from the 840-dollar double-room rate', 'Les pique-niques du midi et les droits d’entrée au parc national ne sont pas compris dans les huit cent quarante dollars'),
          b('The double-room price of 840 dollars covers every single meal and park ticket', 'Le tarif de huit cent quarante dollars couvre absolument tous les repas et entrées'),
          b('Only breakfast and yurt electricity are excluded from the 840-dollar price', 'Seuls le petit-déjeuner et l’électricité de la yourte restent en supplément'),
          b('Single rooms cost exactly 840 dollars with free national park access', 'Les chambres individuelles coûtent huit cent quarante dollars avec parc national gratuit'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Catch « restent à votre charge » (at your own expense) referring to picnic lunches and park entry fees.', 'Repérez l’expression clé « restent à votre charge » appliquée aux pique-niques et droits d’entrée.'),
        },
      ),
      mc(
        P.best,
        [
          b('Auriez-vous l’amabilité de me préciser si la taxe de séjour et les repas sont compris dans le tarif affiché ?', 'Auriez-vous l’amabilité de me préciser si la taxe de séjour et les repas sont compris dans le tarif affiché ?'),
          b('Est-ce que tu sais s’il y a des frais cachés dans ton voyage ?', 'Est-ce que tu sais s’il y a des frais cachés dans ton voyage ?'),
          b('Le prix inclut-il quoi exactement ? Répondez franchement.', 'Le prix inclut-il quoi exactement ? Répondez franchement.'),
          b('Pourriez-vous me dire si sont-ils compris les repas et la taxe ?', 'Pourriez-vous me dire si sont-ils compris les repas et la taxe ?'),
        ],
        {
          fr: 'Quelle question B1 demande avec élégance et exactitude ce que le tarif comprend réellement ?',
          explain: b('Polite conditional « Auriez-vous l’amabilité de me préciser si… » + normal subject-verb order after « si ».', 'Registre B1 irréprochable : « Auriez-vous l’amabilité de me préciser si… » sans inversion après « si ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['Qu’en est-il du supplément seul ?', b('What about the single supplement?', 'Vérifie le surcoût pour voyager en chambre individuelle.')],
          ['À votre charge sur place', b('At your own expense on site', 'Frais non couverts par le forfait payé d’avance.')],
          ['Le tarif inclut-il les pourboires ?', b('Does the rate include tips?', 'Vérifie si le service pour le guide est déjà compté.')],
          ['La demi-pension comprend-elle l’eau ?', b('Does half-board include drinks/water?', 'Précise le contenu exact des dîners inclus.')],
          ['Existe-t-il un tarif de groupe ?', b('Is there a group discount rate?', 'Demande une réduction si plusieurs personnes réservent ensemble.')],
        ],
      ),
      gap(
        P.completeText,
        'Le forfait ___ -il les visites guidées ? Et ___ des transferts depuis la gare : y a-t-il une ___ payante ou gratuite ?',
        [['inclut'], ['qu’en est-il'], ['navette']],
        {
          choices: [
            ['inclut', 'inclus', 'inclure'],
            ['qu’en est-il', 'combien coûte', 'est-ce que'],
            ['navette', 'caution', 'yourte'],
          ],
          explain: b('3rd-person singular « inclut-il » (from inclure), B1 bridge « qu’en est-il des… », and noun « une navette » (shuttle).', 'Inversion « inclut-il » (attention au -t final), expression « qu’en est-il de » et « une navette ».'),
        },
      ),
      ord(
        P.order,
        'Qu’en est-il des repas et des droits d’entrée sur place ?',
        {
          tr: b('What about meals and admission fees on site?', 'Qu’en est-il des repas et des droits d’entrée sur place ?'),
          extra: ['est-ce'],
          explain: b('Idiomatic B1 question frame « Qu’en est-il de… » + plural items « des repas et des droits d’entrée » + « sur place ? ».', 'Tournure B1 élégante « Qu’en est-il de » suivie des compléments et de « sur place ? ».'),
        },
      ),
      conj(
        'inclure',
        b('Present tense (essential for checking what a package covers - watch spelling!)', 'Présent (vérifier ce qu’un forfait comprend : attention à l’orthographe)'),
        [
          ['j’', 'inclus'],
          ['tu', 'inclus'],
          ['il / elle', 'inclut'],
          ['nous', 'incluons'],
          ['vous', 'incluez'],
          ['ils / elles', 'incluent'],
        ],
        {
          given: [0, 3],
          explain: b('Watch 3rd-person singular « il inclut » (ends in -t, unlike j’inclus!) and plural stem inclu- (incluons, incluent).', 'Attention au -t à la 3e personne : « Le séjour inclut-il… ? », contre « j’inclus » et « ils incluent ».'),
        },
      ),
      say(
        'Auriez-vous l’amabilité de me préciser ce que comprend le tarif annoncé, et s’il reste des frais supplémentaires à régler sur place ?',
        b('Would you kindly clarify what the advertised rate includes, and whether any extra fees remain to be paid on site?', 'Auriez-vous l’amabilité de me préciser ce que comprend le tarif annoncé, et s’il reste des frais supplémentaires à régler sur place ?'),
        { tip: b('Deliver « Auriez-vous l’amabilité de » smoothly as one friendly phrase, then pause lightly before « et s’il reste ».', 'Prononcez « Auriez-vous l’amabilité de » d’un seul élan fluide avant la légère pause médiane.') },
      ),
    ],
    [
      b('Vary B1 questions across 5 structures: inversion, conditional requests, « Qu’en est-il de… ? », indirect « savoir si », and precise wh-phrases.', 'Alternez 5 structures B1 : inversion, conditionnel poli, « Qu’en est-il de… ? », question indirecte et mot interrogatif précis.'),
      b('Listen closely for « à votre charge » and « en supplément » to spot hidden fees like park passes, drinks, or single-room charges.', 'Guettez « à votre charge » et « en supplément » pour repérer entrées de parcs, boissons ou chambre seule.'),
      b('Master the present tense of « inclure » (Le tarif inclut-il… ?) so your financial checks sound crisp.', 'Maîtrisez le présent d’« inclure » (« Le tarif inclut-il… ? ») pour vos questions tarifaires.'),
    ],
    [
      ['à votre charge', b('at your own expense', 'à payer par le client en dehors du forfait')],
      ['la taxe de séjour', b('local tourist tax', 'taxe locale par nuitée d’hébergement')],
      ['un supplément', b('a surcharge / extra fee', 'montant ajouté pour une option particulière')],
      ['qu’en est-il de… ?', b('what about… ? (formal B1)', 'formule soignée pour aborder un autre point')],
      ['une navette', b('a shuttle bus/van', 'véhicule assurant la liaison gare-hébergement')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eoa-04-l2-cancellation-accessibility-groups', 'tef26-eoa-04-l2-annulation-accessibilite-groupes'],
    b('Cancellation rules, accessibility & group size', 'Annulation, accessibilité et taille des groupes'),
    b('Drill B1 indirect and conditional structures to check cancellation deadlines, reduced-mobility access, and group limits without friction.', 'Maîtriser les tournures B1 au conditionnel pour vérifier délais d’annulation, accessibilité et taille des groupes sans tension.'),
    [
      b('Spot B1 traps: aggressive questioning, missing conditional clauses, and vague accessibility checks', 'Éviter les pièges B1 : ton soupçonneux, oubli du conditionnel et questions trop vagues sur l’accessibilité'),
      b('Probe cancellation deadlines, weather guarantees, wheelchair/stroller access, and group caps cleanly', 'Interroger nettement sur annulation, garantie météo, mobilité réduite et effectif maximal'),
      b('Use « Dans l’hypothèse où… » and « Serait-il possible de… ? » smoothly on travel calls', 'Utiliser « Dans l’hypothèse où… » et « Serait-il possible de… ? » avec naturel'),
    ],
    12,
    [
      trap(
        b('B1 Trap: Sounding blunt or failing to verify edge cases', 'Piège B1 : manquer de tact ou oublier les imprévus'),
        b(
          'In B1 travel calls, candidates often lose points in two ways: **1. Sounding suspicious** (*Vous cachez des frais ?* -> say **Pourriez-vous me détailler les éventuels suppléments ?**); **2. Asking yes/no questions too broadly** (*C’est accessible ?* -> specify **Les sentiers et l’hébergement conviennent-ils aux personnes à mobilité réduite ?**). Also remember: **en cas d’annulation** never takes *de* before *annulation*!',
          'Deux erreurs fréquentes au B1 : **1. Ton accusateur** (*Vous avez des frais cachés ?* -> préférez **Pourriez-vous me détailler les éventuels suppléments ?**) ; **2. Questions trop vagues** (*C’est accessible ?* -> précisez **L’hébergement convient-il aux personnes à mobilité réduite ?**). Attention aussi à la locution exacte : **en cas d’annulation**.',
        ),
      ),
      tip(
        b('Four precision questions every B1 travel agent expects', 'Quatre questions précises attendues au niveau B1'),
        b(
          'Cover all four safety/comfort angles naturally: **1. Group cap**: *Combien de voyageurs au maximum composent chaque groupe ?* **2. Cancellation**: *Dans quel délai peut-on annuler sans frais en cas d’imprévu ?* **3. Weather plan**: *Que prévoyez-vous si la météo empêche la sortie prévue ?* **4. Accessibility**: *Le circuit est-il adapté aux personnes ayant des difficultés à marcher ?*',
          'Couvrez ces quatre volets avec aisance : **1. Effectif** : *Combien de participants au maximum composent le groupe ?* **2. Annulation** : *Dans quel délai peut-on annuler sans frais ?* **3. Météo** : *Quelle solution proposez-vous en cas de mauvais temps ?* **4. Accessibilité** : *Le parcours est-il adapté aux personnes à mobilité réduite ?*',
        ),
      ),
      flash(
        b('Cancellation, accessibility & group-size expressions', 'Annulation, accessibilité et taille de groupe'),
        [
          ['en cas d’annulation', b('in case of cancellation', 'si le voyageur ou l’agence doit annuler le voyage')],
          ['sans frais jusqu’à…', b('free of charge up until…', 'délai avant lequel aucun pénalité n’est retenue')],
          ['à mobilité réduite', b('with reduced mobility', 'personnes en fauteuil ou marchant difficilement')],
          ['la taille du groupe', b('the group size / headcount', 'nombre minimum et maximum de voyageurs')],
          ['un programme de repli', b('a backup / bad-weather itinerary', 'activité intérieure prévue s’il pleut ou vente')],
          ['une assurance annulation', b('cancellation insurance', 'garantie remboursant le voyage pour motif valable')],
        ],
      ),
      doc(
        DOC_AD_VELO_LOIRE,
        b('Read this Loire Valley cycling tour ad. Which missing items belong to a strong B1 check on logistics & cancellations?', 'Lisez cette annonce de circuit à vélo dans la Loire. Quelles questions manquantes relèvent d’une enquête B1 complète ?'),
        [
          b('Max group size, e-bike rental cost, cancellation deadline, and daily distance difficulty', 'L’effectif maximal, le coût des vélos électriques, le délai d’annulation et le niveau physique'),
          b('Whether hotels are 3-star and whether luggage is transported between stages', 'Si les hôtels sont trois étoiles et si les bagages sont transportés entre les étapes'),
          b('Whether the tour lasts five days and includes a French-speaking guide', 'Si le circuit dure cinq jours avec un guide francophone'),
          b('Which French region the castles are located in', 'Dans quelle région française se trouvent les châteaux'),
        ],
        {
          timer: 35,
          explain: b('3-star hotels, luggage transport, 5 days, French-speaking guide, and Loire castles are written; group size, bike/e-bike fees, cancellation policy, and stage difficulty are missing!', 'Hôtels 3 étoiles, transport des bagages, 5 jours et guide francophone sont déjà écrits ; taille du groupe, location de vélo électrique, annulation et difficulté manquent.'),
        },
      ),
      hear(
        'Nous limitons volontairement nos groupes à dix cyclistes pour garantir la convivialité. Par ailleurs, l’annulation reste sans frais jusqu’à trente jours avant le départ, sauf pour l’acompte de dix pour cent.',
        b('What exact rule applies if a traveler cancels 40 days before departure?', 'Quelle règle exacte s’applique si un voyageur annule quarante jours avant le départ ?'),
        [
          b('No extra penalty applies, except the 10% deposit which is still retained', 'Aucune pénalité supplémentaire ne s’applique, hormis l’acompte de dix pour cent qui reste retenu'),
          b('The entire trip cost is 100% refunded including the 10% deposit', 'La totalité du séjour est remboursée à cent pour cent, acompte compris'),
          b('Only groups larger than ten people receive any cancellation refund', 'Seuls les groupes de plus de dix personnes peuvent annuler sans frais'),
          b('Canceling 40 days ahead incurs a 30% cancellation penalty', 'Annuler quarante jours avant entraîne une retenue de trente pour cent'),
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('Notice the exception at the end: « sans frais jusqu’à trente jours avant le départ, sauf pour l’acompte de dix pour cent ».', 'Attention à la restriction finale « sauf pour l’acompte de dix pour cent » !'),
        },
      ),
      mc(
        P.best,
        [
          b('Savez-vous à combien de participants le groupe est limité, et s’il existe un accès adapté pour une personne à mobilité réduite ?', 'Savez-vous à combien de participants le groupe est limité, et s’il existe un accès adapté pour une personne à mobilité réduite ?'),
          b('C’est accessible ou non, votre truc en bateau ?', 'C’est accessible ou non, votre truc en bateau ?'),
          b('Combien êtes-vous dans le groupe ? Répondez vite.', 'Combien êtes-vous dans le groupe ? Répondez vite.'),
          b('Pourriez-vous me dire combien de participants est-il limité le groupe ?', 'Pourriez-vous me dire combien de participants est-il limité le groupe ?'),
        ],
        {
          fr: 'Quelle tournure B1 interroge clairement et poliment sur la taille du groupe et l’accessibilité ?',
          explain: b('Clean indirect stem « Savez-vous à combien de participants… » + smooth parallel clause « et s’il existe un accès adapté… ».', 'Double question B1 fluide : « Savez-vous à combien de participants… » suivie de « et s’il existe un accès adapté… ».'),
        },
      ),
      sort(
        b('Sort each phrase: Tactful B1 Inquiry vs Blunt / Broken Phrasing.', 'Classez chaque phrase : Question B1 nuancée ou Formulation maladroite / fautive.'),
        [b('Tactful B1 inquiry', 'Question B1 nuancée'), b('Blunt or faulty phrasing', 'Formulation à éviter')],
        [
          ['Serait-il possible d’adapter l’itinéraire en cas de pluie continue ?', 0],
          ['Pourquoi cachez-vous le prix des vélos dans votre annonce ?', 1],
          ['Dans quelles conditions l’acompte est-il remboursé si l’agence annule ?', 0],
          ['J’aimerais savoir est-ce que les fauteuils roulants peuvent monter ?', 1],
          ['Le parcours présente-t-il un dénivelé important pour des marcheurs occasionnels ?', 0],
          ['Si je tombe malade, tu me rends tout mon argent ?', 1],
        ],
      ),
      gap(
        P.completeText,
        'En ___ d’annulation de ma part, l’acompte est-il ___ ? Et l’hébergement est-il ___ aux personnes à mobilité réduite ?',
        [['cas'], ['remboursé'], ['accessible']],
        {
          choices: [
            ['cas', 'délai', 'frais'],
            ['remboursé', 'limité', 'inclus'],
            ['accessible', 'réservé', 'compris'],
          ],
          explain: b('Fixed expression « En cas d’annulation », masculine past participle « remboursé » (with l’acompte), and adjective « accessible ».', 'Locution « En cas d’annulation », accord masculin « l’acompte est-il remboursé » et adjectif « accessible ».'),
        },
      ),
      ord(
        P.order,
        'Combien de voyageurs au maximum composent chaque groupe ?',
        {
          tr: b('How many travelers at most make up each group?', 'Combien de voyageurs au maximum composent chaque groupe ?'),
          extra: ['est-ce'],
          explain: b('« Combien de voyageurs au maximum » (plural subject) + plural verb « composent » + « chaque groupe ? ».', 'Sujet pluriel « Combien de voyageurs au maximum » + verbe « composent » au pluriel.'),
        },
      ),
      conj(
        'prévoir',
        b('Present tense (essential for backup plans, weather, extra fees)', 'Présent (demander ce qui est prévu : météo, frais, matériel)'),
        [
          ['je', 'prévois'],
          ['tu', 'prévois'],
          ['il / elle', 'prévoit'],
          ['nous', 'prévoyons'],
          ['vous', 'prévoyez'],
          ['ils / elles', 'prévoient'],
        ],
        {
          given: [0, 3],
          explain: b('Like voir (-oy- in nous/vous, -oi- in ils/elles): « Que prévoyez-vous en cas de pluie ? » / « Le séjour prévoit-il des pauses ? ».', 'Modèle de voir : « Que prévoyez-vous… ? » et « Le circuit prévoit-il… ? ».'),
        },
      ),
      say(
        'Savez-vous à combien de personnes le groupe est limité, et que prévoyez-vous si la météo empêche la sortie prévue ?',
        b('Do you know how many people the group is capped at, and what do you plan if the weather prevents the scheduled outing?', 'Savez-vous à combien de personnes le groupe est limité, et que prévoyez-vous si la météo empêche la sortie prévue ?'),
        { tip: b('Keep « Savez-vous à combien de personnes » brisk, then emphasize « si la météo empêche » clearly.', 'Enchaînez « à combien de personnes » sans hésiter et détachez bien « si la météo empêche ». ') },
      ),
    ],
    [
      b('Replace suspicious questions with polite B1 wording (« Pourriez-vous me détailler les éventuels suppléments ? »).', 'Remplacez tout ton soupçonneux par une formulation diplomatique (« détailler les éventuels suppléments »).'),
      b('Always separate deposit (« acompte ») rules from full-balance refund rules when asking about cancellations.', 'Distinguez toujours les règles de l’acompte de celles du solde en cas d’annulation.'),
      b('Probe specific accessibility needs (stairs, trails, boarding ramps) and bad-weather backup plans (« programme de repli »).', 'Vérifiez l’accessibilité concrète (marches, sentiers, embarquement) et les solutions de repli météo.'),
    ],
    [
      ['un acompte', b('a booking deposit', 'somme versée d’avance pour confirmer la réservation')],
      ['à mobilité réduite', b('with reduced mobility', 'ayant besoin d’accès sans marches ou adaptés')],
      ['un programme de repli', b('a backup bad-weather plan', 'visite ou atelier proposé s’il pleut')],
      ['le dénivelé', b('elevation gain / slope', 'différence d’altitude lors d’une randonnée')],
      ['prévoir', b('to plan / arrange / anticipate', 'organiser à l’avance pour parer aux imprévus')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eoa-04-l3-live-call-charlevoix-cruise', 'tef26-eoa-04-l3-appel-croisiere-charlevoix'],
    b('Live phone simulation: Charlevoix cruise & eco-stay', 'Appel simulé : croisière et séjour à Charlevoix'),
    b('Lead an audio-only B1 phone inquiry about a whale-watching eco-cruise in Charlevoix, reacting actively and probing tricky constraints.', 'Mener un appel audio B1 sur une croisière écologique à Charlevoix en réagissant avec nuance et en creusant les contraintes.'),
    [
      b('Use B1 reformulation (« Si je comprends bien… ») to double-check cancellation and boarding rules', 'Utiliser la reformulation B1 (« Si je comprends bien… ») pour vérifier annulation et embarquement'),
      b('Probe eco-cruise accessibility, child/senior policies, port fees, and weather cancellations on the phone', 'Vérifier accessibilité, taxes portuaires, capacité du bateau et météo en appel audio'),
      b('Dictate and speak nuanced multi-clause travel inquiries clearly aloud', 'Écrire sous dictée et prononcer avec aisance des questions B1 complexes'),
    ],
    13,
    [
      card(
        b('B1 Superpower: Reformulating to confirm tricky clauses', 'Atout B1 : reformuler pour confirmer un point délicat'),
        b(
          'At B1, don’t just say *D’accord* and jump topics. Show active comprehension by summarizing a condition in your own words before pivoting:',
          'Au niveau B1, montrez que vous comprenez les nuances en reformulant brièvement avant d’enchaîner :',
        ),
        {
          ex: [
            ['Si je comprends bien, en cas de tempête, la croisière est soit reportée, soit remboursée intégralement ?', b('If I understand correctly, in case of a storm, the cruise is either rescheduled or refunded in full?', 'Reformule pour vérifier qu’il n’y a aucune ambiguïté.')],
            ['Autrement dit, il n’y a aucun supplément portuaire à régler le matin du départ ?', b('In other words, there is no port surcharge to pay on departure morning?', 'Confirme l’absence de frais cachés.')],
            ['C’est très rassurant, merci. Et concernant l’embarquement, la passerelle est-elle accessible en fauteuil ?', b('That is very reassuring, thank you. And regarding boarding, is the gangway wheelchair-accessible?', 'Enchaîne sur l’accessibilité.')],
          ],
        },
      ),
      doc(
        DOC_AD_FJORD_CHARLEVOIX,
        b('Inspect this Charlevoix eco-cruise ad. Which question set probes ONLY critical MISSING B1 facts?', 'Inspectez cette annonce de croisière à Charlevoix. Quelle série ne pose que des questions B1 absentes ?'),
        [
          b('Total ticket price, port fees, boarding accessibility, boat capacity, and bad-weather refund policy', 'Le tarif total, les taxes portuaires, l’accessibilité d’embarquement, la capacité et le remboursement météo'),
          b('Whether the boat uses hybrid propulsion and stops in the Saguenay', 'Si le bateau utilise une propulsion hybride et navigue au Saguenay'),
          b('Whether a naturalist guide speaks live on board about whales', 'Si un guide naturaliste commente en direct l’observation des baleines'),
          b('Whether tickets must be asked about by phone before booking', 'S’il faut appeler la billetterie avant de réserver'),
        ],
        {
          timer: 35,
          explain: b('Hybrid boat, whale watching, live naturalist, Saguenay/Charlevoix, and calling ahead are printed; cost, port fees, accessibility, capacity, and weather rules are missing!', 'Propulsion hybride, baleines, guide naturaliste et région sont écrits ; prix, taxes, accès, capacité et météo manquent.'),
        },
      ),
      dlg(
        b('Audio phone call: calling the Charlevoix eco-cruise desk', 'Appel téléphonique : billetterie de la croisière à Charlevoix'),
        b('Listen to Étienne at the Charlevoix ticket office and choose the sharpest B1 response at each stage.', 'Écoutez Étienne à la billetterie de Charlevoix et choisissez la réplique B1 la plus fine à chaque étape.'),
        [['Vous', 'f'], ['Étienne', 'm']],
        [
          [0, { options: ['Allô, bonjour Monsieur ! Je vous appelle au sujet de votre croisière écologique dans Charlevoix. Auriez-vous quelques minutes pour me renseigner ?', 'Allô ! Est-ce que le bateau est silencieux à propulsion hybride avec un guide naturaliste ?', 'Salut Étienne, ça coûte combien d’aller voir les baleines demain ?'], explain: b('Open politely using vous without repeating printed ad lines about hybrid propulsion or the guide.', 'Accueil poli au vouvoiement sans redemander les mentions déjà imprimées sur le bateau ou le guide.') }],
          [1, 'Bonjour Madame ! Oui, tout à fait, je vous écoute avec plaisir. Souhaitez-vous des précisions pour une date en particulier ?', 'Hello Madam! Yes, certainly, I am listening gladly. Would you like details for a specific date?'],
          [0, { options: ['Oui, nous envisageons le week-end prochain. Pourriez-vous m’indiquer le tarif complet par adulte, taxes et droits portuaires inclus ?', 'Est-ce que vous observez vraiment des baleines au Saguenay ?', 'Combien coûte le billet ? Et est-ce qu’il y a d’autres frais ?'], explain: b('Gives helpful context (« week-end prochain ») and uses « Pourriez-vous m’indiquer… » to probe hidden port fees.', 'Précise le contexte puis vérifie d’un seul coup tarif adulte, taxes et droits portuaires.') }],
          [1, 'La croisière coûte cent dix dollars par adulte tout compris, sans aucuns frais portuaires cachés. Les départs ont lieu à neuf heures et à treize heures trente.', 'The cruise costs one hundred ten dollars per adult all-inclusive, with no hidden port fees. Departures are at nine a.m. and one thirty p.m.'],
          [0, { options: ['Parfait, c’est très transparent, merci ! Savez-vous quelle est la capacité maximale du bateau, et la passerelle permet-elle l’accès en fauteuil roulant ?', 'Cent dix dollars ! Et c’est à quelle heure le départ déjà ?', 'Est-ce qu’il faut payer des droits portuaires à neuf heures du matin ?'], explain: b('Acknowledges pricing transparency, then rotates to « Savez-vous… » on capacity and wheelchair accessibility.', 'Réagit positivement puis varie avec « Savez-vous… » sur capacité du bateau et accès fauteuil.') }],
          [1, 'Nous embarquons trente passagers au maximum, et le pont principal ainsi que les toilettes sont entièrement accessibles aux fauteuils roulants. En revanche, en cas de fort vent, nous décalons au lendemain ou nous remboursons.', 'We board thirty passengers at most, and the main deck as well as restrooms are fully wheelchair accessible. However, in strong wind, we reschedule to the next day or refund.'],
          [0, { options: ['Si je comprends bien, en cas de mauvaise météo, on peut choisir le remboursement plutôt que le report ? Et faut-il réserver longtemps à l’avance ?', 'D’accord, trente passagers au maximum. Merci, au revoir !', 'Est-ce que les toilettes sont sur le pont principal ?'], explain: b('Demonstrates crisp B1 reformulation (« Si je comprends bien… ») on weather cancellation and asks booking lead time.', 'Reformule clairement l’option météo (« Si je comprends bien… ») et vérifie le délai de réservation.') }],
        ],
        true,
      ),
      hear(
        'Nous conseillons vivement de réserver au moins soixante-douze heures à l’avance en haute saison, et d’arriver sur le quai trente minutes avant l’appareillage avec un coupe-vent chaud.',
        b('What two timing recommendations and clothing advice did the agent give?', 'Quelles recommandations de délai et de tenue l’agent vient-il de donner ?'),
        [
          b('Book at least 72 hours ahead in peak season, arrive 30 minutes early, and bring a warm windbreaker', 'Réserver soixante-douze heures à l’avance en haute saison, arriver trente minutes avant et prévoir un coupe-vent chaud'),
          b('Buy tickets on the dock 30 minutes ahead and wear light summer shorts', 'Prendre les billets sur le quai trente minutes avant et porter un short léger'),
          b('Book 24 hours ahead and wait on board 72 minutes before departure', 'Réserver vingt-quatre heures avant et monter à bord soixante-douze minutes à l’avance'),
          b('Arrival right at departure time is fine because windbreakers are lent free', 'Arriver juste à l’heure du départ suffit car des coupe-vent sont prêtés'),
        ],
        {
          voice: 'm2',
          timer: 30,
          explain: b('Listen for « soixante-douze heures à l’avance » (72 h), « trente minutes avant l’appareillage », and « coupe-vent chaud ».', 'Repérez « soixante-douze heures », « trente minutes avant » et « coupe-vent chaud ».'),
        },
      ),
      dict(
        'Si je comprends bien, aucun frais portuaire supplémentaire ne s’ajoute au tarif annoncé.',
        {
          voice: 'f',
          hint: b('Watch double p in « supplémentaire » and final -t in « s’ajoute ».', 'Attention aux deux p de « supplémentaire » et à l’élision « s’ajoute ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Autrement dit, si la sortie est annulée pour raison météo, le remboursement intégral reste garanti même pour le billet du week-end ?', 'Autrement dit, si la sortie est annulée pour raison météo, le remboursement intégral reste garanti même pour le billet du week-end ?'),
          b('Donc vous gardez mon argent s’il y a du vent !', 'Donc vous gardez mon argent s’il y a du vent !'),
          b('Je n’ai pas compris votre longue explication sur les bateaux.', 'Je n’ai pas compris votre longue explication sur les bateaux.'),
          b('Est-ce que le guide naturaliste rembourse si on a mal au cœur ?', 'Est-ce que le guide naturaliste rembourse si on a mal au cœur ?'),
        ],
        {
          fr: 'Comment reformuler une condition météo pour vérifier qu’un remboursement complet est garanti ?',
          explain: b('Uses « Autrement dit… » + clean conditional check confirming full refund (« remboursement intégral ») without antagonism.', 'Emploie « Autrement dit… » pour confirmer posément le remboursement intégral en cas de mauvaise météo.'),
        },
      ),
      sort(
        b('Sort each B1 sentence by its pragmatic role: Checking Hidden Costs, Probing Logistics & Access, or Reformulating.', 'Classez chaque phrase B1 selon son rôle : Frais cachés, Logistique et accès, ou Reformulation.'),
        [b('Hidden costs & policies', 'Frais cachés et conditions'), b('Logistics & accessibility', 'Logistique et accès'), b('B1 reformulation', 'Reformulation B1')],
        [
          ['Y a-t-il une taxe de séjour ou des frais de dossier en plus ?', 0],
          ['Le sentier comporte-t-il des passages étroits ou des escaliers raides ?', 1],
          ['Si je comprends bien, les boissons restent à régler séparément au dîner ?', 2],
          ['Sous quelles conditions peut-on modifier les dates sans pénalité ?', 0],
          ['Un parking gratuit est-il prévu près de l’embarcadère ?', 1],
          ['Autrement dit, le groupe ne dépasse jamais douze voyageurs ?', 2],
        ],
      ),
      gap(
        P.completeText,
        'Si je comprends ___ , le bateau accueille trente passagers au ___ , et en cas de vent fort, vous proposez un report ou un remboursement ___ .',
        [['bien'], ['maximum'], ['intégral']],
        {
          choices: [
            ['bien', 'mieux', 'vrai'],
            ['maximum', 'départ', 'tarif'],
            ['intégral', 'portuaire', 'supplémentaire'],
          ],
          explain: b('B1 confirmation stem « Si je comprends bien », « au maximum », and « remboursement intégral » (full refund).', 'Expressions exactes : Si je comprends bien, au maximum, remboursement intégral.'),
        },
      ),
      ord(
        P.order,
        'Autrement dit , le tarif inclut-il l’ensemble des taxes portuaires ?',
        {
          tr: b('In other words, does the rate include all port taxes?', 'Autrement dit, le tarif inclut-il l’ensemble des taxes portuaires ?'),
          extra: ['est-ce'],
          explain: b('B1 bridge « Autrement dit , » + formal verb inversion « inclut-il » + « l’ensemble des taxes portuaires ? ».', 'Transition « Autrement dit , » suivie de l’inversion soignée « le tarif inclut-il… ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['Si je comprends bien…', b('If I understand correctly…', 'Reformule la réponse pour confirmer qu’il n’y a aucun doute.')],
          ['Autrement dit…', b('In other words…', 'Résume un point complexe en termes simples et nets.')],
          ['Un remboursement intégral', b('A full 100% refund', 'Remboursement de toute la somme versée sans retenue.')],
          ['Des droits portuaires', b('Port / harbor fees', 'Taxes locales payées à l’embarquement maritime.')],
          ['Sous quelles conditions… ?', b('Under what conditions… ?', 'Interroge avec précision sur les critères à remplir.')],
        ],
      ),
      say(
        'Si je comprends bien, en cas de mauvaise météo, le remboursement intégral est garanti sans frais de dossier ?',
        b('If I understand correctly, in case of bad weather, a full refund is guaranteed with no admin fee?', 'Si je comprends bien, en cas de mauvaise météo, le remboursement intégral est garanti sans frais de dossier ?'),
        { tip: b('Raise your intonation gently at the end on « sans frais de dossier ? » to invite clear confirmation.', 'Montez légèrement la voix à la fin pour transformer votre reformulation en demande de confirmation.') },
      ),
    ],
    [
      b('Use « Si je comprends bien… » and « Autrement dit… » to confirm tricky cancellation or fee clauses like a true B1 speaker.', 'Employez « Si je comprends bien… » et « Autrement dit… » pour valider les clauses délicates au niveau B1.'),
      b('Check hidden extras systematically on excursions: port taxes, park passes, booking fees, and weather policies.', 'Vérifiez systématiquement taxes portuaires, entrées de parcs, frais de dossier et politique météo.'),
      b('Ask concrete accessibility questions (boarding ramps, ground-floor rooms, restrooms, trail difficulty).', 'Posez des questions concrètes sur l’accessibilité (passerelle, plain-pied, sanitaires, dénivelé).'),
    ],
    [
      ['si je comprends bien', b('if I understand correctly', 'introduit une reformulation pour vérifier un détail')],
      ['autrement dit', b('in other words', 'sert à résumer plus simplement ce que l’on vient d’entendre')],
      ['un remboursement intégral', b('a full refund', 'somme rendue en totalité')],
      ['sous quelles conditions', b('under what conditions', 'demande les règles précises d’application')],
      ['l’embarquement (m.)', b('boarding (a boat/ferry)', 'montée des passagers à bord')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eoa-04-l4-dietary-allergies-10-questions', 'tef26-eoa-04-l4-regimes-imprevus-et-cloture'],
    b('Dietary options, eco-claims & full 10-question pacing', 'Régimes alimentaires, garanties et rythme des 10 questions'),
    b('Probe special diets, eco-certifications, and unexpected exclusions in a Provence gastronomy tour, pacing 10 distinct questions cleanly.', 'Vérifier régimes alimentaires, labels écologiques et exclusions lors d’un week-end en Provence en tenant le rythme des 10 questions.'),
    [
      b('Pace ~10 varied formal questions across 5 topics in under 5 minutes without stalling', 'Enchaîner environ 10 questions variées sur 5 axes en 5 minutes sans blocage'),
      b('Verify vegetarian, gluten-free, and allergy accommodations gracefully on guided tours', 'Vérifier options végétariennes, sans gluten et allergies avec naturel lors d’un séjour'),
      b('Respond diplomatically to partial exclusions and deliver polished B1 spoken closings', 'Réagir avec tact à une exclusion partielle et prononcer une clôture B1 soignée'),
    ],
    13,
    [
      tip(
        b('5-Theme B1 Grid for Effortless 10-Question Coverage', 'Grille B1 en 5 axes pour couvrir 10 questions avec aisance'),
        b(
          'On any B1 travel or eco-stay ad, move smoothly across 5 pillars (2 questions each = **10 varied questions**): **1. Pricing & Extras** (base rate, tourist tax, single supplement), **2. Cancellations** (deadline, refund vs voucher, insurance), **3. Group & Guide** (max headcount, guide pace/language), **4. Access & Transport** (station shuttle, mobility/stairs), **5. Meals & Comfort** (allergies/vegetarian options, linen/eco standards).',
          'Sur toute annonce B1 de voyage ou d’éco-séjour, parcourez 5 axes (2 questions par axe = **10 questions variées**) : **1. Prix et suppléments** (tarif, taxe, chambre seule), **2. Annulation** (délai, remboursement ou avoir), **3. Groupe** (effectif max, rythme), **4. Accès et navettes** (gare, mobilité réduite), **5. Repas et confort** (allergies, options végétariennes, draps ou label).',
        ),
      ),
      flash(
        b('Dietary needs, comfort & B1 eco-stay checks', 'Régimes alimentaires, confort et garanties B1'),
        [
          ['un régime alimentaire spécifique', b('a specific dietary requirement', 'alimentation sans gluten, végétarienne ou sans lactose')],
          ['une allergie sévère', b('a severe food allergy', 'réaction dangereuse imposant de vérifier les ingrédients')],
          ['le linge de maison', b('bed linen and towels', 'draps et serviettes fournis ou à apporter')],
          ['un bon d’achat / avoir', b('a travel credit / voucher', 'somme reportée sur un futur séjour au lieu d’un remboursement')],
          ['des produits de saison', b('seasonal local produce', 'ingrédients frais issus du territoire')],
          ['Je reste à votre écoute.', b('I am open to hearing / thank you for letting me know.', 'formule posée pour continuer l’échange')],
        ],
      ),
      doc(
        DOC_AD_PROVENCE_TERROIR,
        b('Check this Provence culinary weekend ad. Which 3 questions probe essential MISSING B1 concerns?', 'Observez cette annonce de week-end en Provence. Quelles 3 questions couvrent des aspects B1 essentiels manquants ?'),
        [
          b('Total price & tourist tax, allergy/vegetarian menu options, and cancellation/station-shuttle rules', 'Tarif total et taxe de séjour, adaptation aux allergies ou régimes végétariens, annulation et navette gare'),
          b('Whether olive estates are visited and whether there is a cooking workshop', 'Si l’on visite des domaines oléicoles avec un atelier cuisine'),
          b('Whether guests sleep two nights in a guesthouse in Provence', 'Si l’hébergement dure deux nuitées en maison d’hôtes en Provence'),
          b('How long the gastronomic weekend lasts in total', 'Combien de jours dure le week-end gastronomique au total'),
        ],
        {
          timer: 35,
          explain: b('Olive estate visits, cooking workshop, 2 nights in a guesthouse, and Provence are stated; total price/tax, diet adaptations, cancellation, and station access are missing!', 'Domaines oléicoles, atelier cuisine, deux nuitées et Provence sont déjà écrits ; prix, allergies, annulation et navettes manquent.'),
        },
      ),
      dlg(
        b('Audio phone call: negotiating diet adaptations & voucher rules in Provence', 'Appel téléphonique : vérifier allergies et avoir en Provence'),
        b('Listen to Madame Moreau about the Provence weekend and handle partial exclusions with B1 poise.', 'Écoutez Madame Moreau sur le week-end en Provence et réagissez avec tact face aux restrictions.'),
        [['Vous', 'm'], ['Madame Moreau', 'f']],
        [
          [0, 'Allô, bonjour Madame ! Je vous appelle au sujet du week-end gastronomique en Provence. Auriez-vous quelques minutes pour répondre à plusieurs précisions pratiques ?', 'Hello Madam! I am calling about the gastronomic weekend in Provence. Would you have a few minutes to answer several practical questions?'],
          [1, 'Bonjour Monsieur ! Oui, volontiers. C’est un séjour très apprécié en petit comité. Par quoi souhaitez-vous commencer ?', 'Hello Sir! Yes, gladly. It is a very popular small-group stay. Where would you like to begin?'],
          [0, { options: ['Merci beaucoup. Pourriez-vous d’abord m’indiquer le tarif par personne et si le linge de lit ainsi que la taxe de séjour sont inclus ?', 'Est-ce qu’il y a deux nuitées en maison d’hôtes et un atelier de cuisine provençale ?', 'Combien coûtent les olives dans les domaines oléicoles ?'], explain: b('Avoid repeating guesthouse nights or cooking workshop; check total price, linen, and tourist tax politely.', 'Ne redemandez ni les deux nuitées ni l’atelier cuisine ; demandez tarif, draps et taxe de séjour.') }],
          [1, 'Le week-end coûte quatre cent vingt euros tout compris, draps et serviettes fournis, mais la taxe de séjour de trois euros par nuit reste à régler sur place. Attention toutefois : la maison d’hôtes comporte des escaliers anciens sans ascenseur.', 'The weekend costs four hundred twenty euros all-inclusive, sheets and towels provided, though the three-euro-per-night tourist tax is paid on site. Note however: the guesthouse has old stairs without an elevator.'],
          [0, { options: ['Je vous remercie de cette précision importante sur les escaliers. Par ailleurs, l’atelier de cuisine peut-il s’adapter à un régime végétarien ou sans gluten ?', 'Des escaliers ? C’est ridicule pour quatre cent vingt euros !', 'Est-ce que la taxe de séjour est de trois euros par nuit déjà ?'], explain: b('Thank her calmly for flagging the stairs, then pivot with « Par ailleurs » to dietary/allergy adaptations.', 'Remerciez de cette transparence puis enchaînez avec « Par ailleurs » sur les adaptations alimentaires.') }],
          [1, 'Nous adaptons volontiers les menus pour les végétariens si vous prévenez une semaine avant, mais pour une allergie sévère au gluten, des traces restent possibles dans notre cuisine artisanale. En cas d’annulation tardive, nous délivrons uniquement un avoir valable un an.', 'We gladly adapt menus for vegetarians if notified a week ahead, though for severe gluten allergies traces may remain in our artisanal kitchen. For late cancellation, we only issue a one-year travel credit.'],
          [0, { options: ['D’accord, c’est parfaitement clair et honnête. Je vais vérifier avec mon accompagnant concernant les allergies, puis je vous recontacterai rapidement. Merci beaucoup et bonne journée !', 'Un avoir seulement ? Ce n’est pas légal, je raccroche !', 'Quand se passe l’atelier de cuisine provençale ?'], explain: b('Acknowledge her honesty gracefully, explain your clear next step, and close warmly at B1 level.', 'Saluez sa franchise, expliquez votre prochaine étape avec mesure et concluez chaleureusement.') }],
        ],
        true,
      ),
      hear(
        'Le groupe ne dépasse jamais huit convives afin de préserver la qualité des échanges. Pour les personnes venant en train, nous organisons une navette gratuite depuis la gare d’Avignon sur simple demande quarante-huit heures avant.',
        b('What two advantages does the Provence organizer offer travelers?', 'Quels deux avantages l’organisatrice propose-t-elle aux voyageurs ?'),
        [
          b('Groups capped at 8 guests and a free shuttle from Avignon train station if requested 48 hours ahead', 'Groupe limité à huit convives et navette gratuite depuis la gare d’Avignon sur demande quarante-huit heures avant'),
          b('Groups of up to 18 guests and a paid taxi from Avignon station', 'Groupe de dix-huit convives et taxi payant depuis la gare d’Avignon'),
          b('Automatic free shuttle even if travelers forget to notify ahead', 'Navette automatique gratuite même sans prévenir à l’avance'),
          b('Private tours for 2 guests only departing from Marseille airport', 'Visites pour deux personnes uniquement au départ de Marseille'),
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('Catch « huit convives » (8 guests) and « navette gratuite… sur simple demande quarante-huit heures avant ».', 'Repérez « huit convives », « navette gratuite » et la condition « quarante-huit heures avant ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Dans l’hypothèse où l’un des participants suivrait un régime sans lactose, l’atelier pourrait-il adapter les recettes ?', 'Dans l’hypothèse où l’un des participants suivrait un régime sans lactose, l’atelier pourrait-il adapter les recettes ?'),
          b('Est-ce que vous cuisinez des trucs végétariens ou sans lait ?', 'Est-ce que vous cuisinez des trucs végétariens ou sans lait ?'),
          b('Pourriez-vous me dire si pouvez-vous changer le menu pour une allergie ?', 'Pourriez-vous me dire si pouvez-vous changer le menu pour une allergie ?'),
          b('Les végétariens ont-ils le droit de manger chez vous ?', 'Les végétariens ont-ils le droit de manger chez vous ?'),
        ],
        {
          fr: 'Quelle phrase B1 pose la question des régimes alimentaires avec le meilleur niveau de langue ?',
          explain: b('« Dans l’hypothèse où… + conditionnel » is a flagship B1 structure showing solid command of polite hypotheticals!', '« Dans l’hypothèse où… + conditionnel » illustre parfaitement la nuance et le niveau B1 attendus.'),
        },
      ),
      sort(
        b('Sort each question into the 5-Axis B1 Travel Grid: Costs & Extras, Access & Transfers, or Meals & Comfort.', 'Classez chaque question selon la grille B1 : Tarifs et extras, Accès et navettes, ou Repas et confort.'),
        [b('Costs & cancellation', 'Tarifs et annulation'), b('Access & station transfers', 'Accès et navettes'), b('Meals, allergies & comfort', 'Repas et confort')],
        [
          ['En cas d’annulation, proposez-vous un remboursement ou uniquement un avoir ?', 0],
          ['Une navette assure-t-elle la liaison depuis la gare la plus proche ?', 1],
          ['Les repas tiennent-ils compte des allergies alimentaires sévères ?', 2],
          ['Quel est le montant du supplément pour une chambre individuelle ?', 0],
          ['Le gîte comporte-t-il des chambres situées de plain-pied ?', 1],
          ['Les draps et le linge de toilette sont-ils fournis dans le chalet ?', 2],
        ],
      ),
      gap(
        P.completeText,
        'Dans l’___ où un voyageur aurait une allergie alimentaire, l’équipe peut-elle ___ le menu ? Et les chambres sont-elles situées de ___ ?',
        [['hypothèse'], ['adapter'], ['plain-pied']],
        {
          choices: [
            ['hypothèse', 'occasion', 'attente'],
            ['adapter', 'inclure', 'annuler'],
            ['plain-pied', 'navette', 'séjour'],
          ],
          explain: b('B1 hypothetical « Dans l’hypothèse où… », verb « adapter le menu », and ground-floor access « de plain-pied ».', 'Structures exactes : Dans l’hypothèse où, adapter le menu, chambres situées de plain-pied.'),
        },
      ),
      ord(
        P.order,
        'Votre cuisine peut-elle s’adapter aux régimes végétariens ou sans gluten ?',
        {
          tr: b('Can your kitchen accommodate vegetarian or gluten-free diets?', 'Votre cuisine peut-elle s’adapter aux régimes végétariens ou sans gluten ?'),
          extra: ['est-ce'],
          explain: b('Noun inversion « Votre cuisine peut-elle » + reflexive infinitive « s’adapter » + « aux régimes végétariens ou sans gluten ? ».', 'Inversion avec sujet nominal : Votre cuisine peut-elle + s’adapter + aux régimes…'),
        },
      ),
      say(
        'Dans l’hypothèse où un participant suivrait un régime sans gluten, pourriez-vous adapter les repas si nous prévenons une semaine à l’avance ?',
        b('In the event that a participant follows a gluten-free diet, could you adapt the meals if we notify a week in advance?', 'Dans l’hypothèse où un participant suivrait un régime sans gluten, pourriez-vous adapter les repas si nous prévenons une semaine à l’avance ?'),
        { tip: b('Keep a steady B1 pace across « Dans l’hypothèse où » and pause lightly before « pourriez-vous adapter ».', 'Gardez un débit posé sur « Dans l’hypothèse où » et marquez une légère respiration avant « pourriez-vous ». ') },
      ),
      say(
        'Je vous remercie sincèrement de votre franchise. Je vérifie ces éléments avec mon groupe et je vous recontacte demain matin, bonne journée !',
        b('I sincerely thank you for your honesty. I will check these details with my group and contact you again tomorrow morning, have a nice day!', 'Je vous remercie sincèrement de votre franchise. Je vérifie ces éléments avec mon groupe et je vous recontacte demain matin, bonne journée !'),
        { tip: b('Deliver the whole closing calmly without speeding up at the end.', 'Concluez à rythme régulier et chaleureux sans accélérer la dernière phrase.') },
      ),
    ],
    [
      b('Cover 5 themes x 2 questions (Costs, Cancellations, Group, Access/Transfers, Meals/Comfort) to hit 10 questions cleanly.', 'Parcourez les 5 axes (Tarifs, Annulation, Groupe, Accès, Repas) à raison de 2 questions chacun pour atteindre 10 questions.'),
      b('Use « Dans l’hypothèse où… + conditionnel » and « de plain-pied » to check allergies and mobility smoothly.', 'Employez « Dans l’hypothèse où… + conditionnel » et « de plain-pied » pour allergies et accessibilité.'),
      b('Thank the speaker for transparent warnings before confirming or asking time to verify with fellow travelers.', 'Remerciez de toute précision transparente avant de confirmer ou de demander un délai de réflexion.'),
    ],
    [
      ['de plain-pied', b('on the ground floor / step-free', 'accessible directement sans escalier à monter')],
      ['un avoir', b('a credit voucher (instead of refund)', 'somme réutilisable pour un autre séjour ou achat')],
      ['dans l’hypothèse où', b('in the event that / supposing', 'introduit une hypothèse soignée suivie du conditionnel')],
      ['le linge de maison', b('bed sheets and bath towels', 'draps, taies et serviettes fournis dans un gîte')],
      ['la franchise', b('honesty / openness', 'clarté et sincérité de l’interlocuteur')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eoa-04-l5-graded-tef-assignment', 'tef26-eoa-04-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Eco-Stay Call (B1)', 'Devoir noté type TEF : appel éco-séjour (B1)'),
    b('Complete your graded B1 TEF Section A assignment on a Jura eco-lodge stay with timed drills and a full audio-only phone call.', 'Réussir le devoir noté type TEF Section A (B1) autour d’un éco-séjour dans le Jura avec exercices chronométrés et appel audio complet.'),
    [
      b('Exclude printed Jura ad details and target 10 non-repetitive B1 questions under timing', 'Écarter les mentions écrites de l’annonce du Jura et cibler 10 questions B1 sans répétition'),
      b('Catch single-play eco-lodge details on hidden charges, snow gear, transfers, and cancellation credits', 'Comprendre dès la première écoute frais cachés, équipement, navette gare et avoir d’annulation'),
      b('Lead the full B1 audio phone inquiry from formal greeting to diplomatic reformulation and closing', 'Mener l’appel audio B1 complet de l’ouverture formelle à la reformulation et à la prise de congé'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section A Travel & Eco-Stay (B1)', 'Devoir noté type TEF : EO Section A Voyage et éco-séjour (B1)'),
        b(
          '**Exam Protocol**: Read the Jura eco-stay ad carefully, pass the timed comprehension, register, and dictation checks (zero penalty on MCQs), then lead the **capstone audio-only phone call** hitting all 5 B1 travel pillars without repeating *est-ce que*: **rates & hidden extras**, **cancellations**, **group size**, **accessibility & station transfers**, and **dietary/linen details**.',
          '**Protocole d’examen** : lisez l’annonce de l’éco-séjour dans le Jura, validez les épreuves chronométrées (zéro pénalité), puis menez l’**appel téléphonique audio complet** en couvrant les 5 axes B1 sans répéter *est-ce que* : **tarifs et suppléments**, **annulation**, **effectif**, **accessibilité et navettes**, **repas et confort**.',
        ),
      ),
      doc(
        DOC_EXAM_JURA_ECOLODGE,
        b('Which single group lists ONLY information ALREADY printed in the Jura eco-lodge ad?', 'Quelle option contient UNIQUEMENT des informations DÉJÀ écrites dans l’annonce du Jura ?'),
        [
          b('Hiking and crafts, 4 days / 3 nights, low-energy wooden chalets, local producer meals, all-year departures', 'Randonnée et artisanat, quatre jours et trois nuits, chalets en bois basse consommation, repas locaux, toute l’année'),
          b('Total price, single supplement, tourist tax, and whether sheets/towels are included', 'Tarif total, supplément chambre seule, taxe de séjour et draps fournis ou non'),
          b('Maximum group size, wheelchair accessibility, and free station shuttle schedule', 'Effectif maximal du groupe, accessibilité fauteuil et horaires de navette depuis la gare'),
          b('Cancellation notice deadline, weather backup program, and gluten-free options', 'Délai d’annulation, programme de repli météo et options sans gluten'),
        ],
        {
          timer: 40,
          explain: b('Activities, 4 days/3 nights, eco-chalets, local meals, and year-round schedule are printed; every price, tax, group cap, access, transfer, and cancellation rule is missing!', 'Activités, durée, chalets écologiques, repas locaux et toute l’année figurent dans l’annonce ; tarifs, taxes, groupe, accès et annulation manquent.'),
        },
      ),
      hear(
        'Allô, bonjour ! Oui, je suis responsable des séjours dans le Jura et j’ai quelques minutes à vous consacrer. Quelle période de l’année vous intéresse ?',
        b('Pick the strongest B1 response answering her question and opening with a varied inquiry on pricing and extras.', 'Choisissez la meilleure réplique B1 répondant à sa question puis interrogeant avec élégance sur tarif et extras.'),
        [
          b('Bonjour Monsieur ! Nous envisageons un séjour en octobre. Auriez-vous l’amabilité de me préciser le tarif par personne et ce qu’il inclut exactement ?', 'Bonjour Monsieur ! Nous envisageons un séjour en octobre. Auriez-vous l’amabilité de me préciser le tarif par personne et ce qu’il inclut exactement ?'),
          b('Salut ! Vos chalets sont bien en bois basse consommation avec des repas locaux ?', 'Salut ! Vos chalets sont bien en bois basse consommation avec des repas locaux ?'),
          b('Je voudrais venir quatre jours et trois nuits dans le Jura, est-ce que c’est possible toute l’année ?', 'Je voudrais venir quatre jours et trois nuits dans le Jura, est-ce que c’est possible toute l’année ?'),
          b('Merci beaucoup pour votre aide et excellente fin de journée !', 'Merci beaucoup pour votre aide et excellente fin de journée !'),
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('Answers the season question (« en octobre ») and launches smoothly with « Auriez-vous l’amabilité de me préciser… » on missing rate and inclusions.', 'Répond sur la période (« octobre ») puis utilise une formule B1 soignée sur le prix et ce qu’il inclut.'),
        },
      ),
      hear(
        'En octobre, le séjour est à cinq cent quatre-vingts euros en chalet partagé, repas et ateliers inclus. En revanche, les draps coûtent douze euros en supplément et la taxe de séjour s’ajoute à l’arrivée.',
        b('What hidden costs did you catch, and what is your smartest B1 follow-up?', 'Quels frais supplémentaires venez-vous de repérer et quelle relance B1 poser ensuite ?'),
        [
          b('Sheets cost 12 euros extra and tourist tax is added on arrival; ask about group size cap and single-room supplement', 'Les draps coûtent douze euros en supplément et la taxe de séjour s’ajoute sur place ; demandez l’effectif maximal et le supplément individuel'),
          b('All bed sheets and local taxes are included inside the 580-euro rate; ask if meals are local', 'Draps et taxe de séjour sont déjà inclus dans les cinq cent quatre-vingts euros ; demandez si les repas sont locaux'),
          b('Workshops cost twelve euros each per day; ask how many nights the stay lasts', 'Les ateliers coûtent douze euros par jour ; demandez combien de nuits dure le séjour'),
          b('October stays are sold out; hang up politely right away', 'Les séjours d’octobre sont complets ; raccrochez poliment'),
        ],
        {
          voice: 'm2',
          timer: 30,
          explain: b('Catch « draps coûtent douze euros en supplément » and « la taxe de séjour s’ajoute », then probe remaining missing B1 points!', 'Repérez les deux frais en plus (draps et taxe de séjour) puis enchaînez sur groupe maximal et chambre seule.'),
        },
      ),
      mc(
        P.form,
        [
          b('Qu’en est-il de l’accessibilité des chalets pour une personne à mobilité réduite, et proposez-vous une navette depuis la gare ?', 'Qu’en est-il de l’accessibilité des chalets pour une personne à mobilité réduite, et proposez-vous une navette depuis la gare ?'),
          b('Qu’en est-il est l’accessibilité des chalets et est-ce que tu as une navette ?', 'Qu’en est-il est l’accessibilité des chalets et est-ce que tu as une navette ?'),
          b('Pourriez-vous me dire si proposez-vous un transport depuis la gare ?', 'Pourriez-vous me dire si proposez-vous un transport depuis la gare ?'),
          b('Combien de personnes à mobilité réduite peuvent payer la navette ?', 'Combien de personnes à mobilité réduite peuvent payer la navette ?'),
        ],
        {
          timer: 30,
          explain: b('« Qu’en est-il de + noun » + smooth inversion « et proposez-vous… ? » keeps B1 syntax spotless.', 'Structure B1 irréprochable : « Qu’en est-il de… » suivi de l’inversion « proposez-vous… ».'),
        },
      ),
      gap(
        P.completeText,
        'Si je comprends ___ , la taxe de séjour reste à ___ sur place. Dans l’hypothèse ___ je devrais annuler, quel ___ faut-il respecter ?',
        [['bien'], ['régler'], ['où'], ['délai']],
        {
          choices: [
            ['bien', 'vrai', 'clair'],
            ['régler', 'inclure', 'visiter'],
            ['où', 'que', 'quand'],
            ['délai', 'supplément', 'chalet'],
          ],
          explain: b('« Si je comprends bien », « à régler sur place », « Dans l’hypothèse où », and masculine « quel délai ».', 'Formules exactes : Si je comprends bien, à régler sur place, Dans l’hypothèse où, quel délai.'),
        },
      ),
      ord(
        P.order,
        'Combien de participants au maximum composent les sorties accompagnées ?',
        {
          tr: b('How many participants at most make up the guided outings?', 'Combien de participants au maximum composent les sorties accompagnées ?'),
          extra: ['est-ce'],
          explain: b('« Combien de participants au maximum » + plural verb « composent » + « les sorties accompagnées ? ».', 'Sujet pluriel « Combien de participants au maximum » + verbe « composent » sans « est-ce ».'),
        },
      ),
      conj(
        'envoyer',
        b('Present tense (sending booking forms, confirmation emails, or dietary lists - watch y -> i!)', 'Présent (envoyer confirmation, formulaire ou liste d’allergies : attention au y -> i)'),
        [
          ['j’', 'envoie'],
          ['tu', 'envoies'],
          ['il / elle', 'envoie'],
          ['nous', 'envoyons'],
          ['vous', 'envoyez'],
          ['ils / elles', 'envoient'],
        ],
        {
          given: [0, 3],
          explain: b('Stem changes -oy- to -oi- before silent endings (j’envoie, ils envoient), keeping -y- in nous envoyons / vous envoyez.', 'Le y devient i devant e muet (j’envoie, ils envoient), mais reste y avec nous envoyons et vous envoyez.'),
        },
      ),
      dict(
        'Auriez-vous l’amabilité de m’indiquer si un programme de repli est prévu en cas de pluie ?',
        {
          voice: 'f',
          hint: b('Notice « Auriez-vous l’amabilité de », « m’indiquer », and « en cas de pluie ».', 'Attention à « Auriez-vous l’amabilité de », « m’indiquer » et « en cas de pluie ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-A Audio Phone Call: Jura Eco-Lodge Stay', 'Appel noté TEF EO-A : Éco-séjour dans le Jura'),
        b('Complete the full audio-only simulated TEF B1 call with Manager Camille covering fees, group cap, accessibility, station transfer, allergies, and cancellation.', 'Menez l’appel téléphonique audio B1 complet avec Camille sur l’éco-séjour du Jura : frais, effectif, accessibilité, navette, allergies et annulation.'),
        [['Vous', 'm'], ['Camille (Jura Éco)', 'f']],
        [
          [0, { options: ['Allô, bonjour Madame ! Je vous appelle au sujet de votre éco-séjour dans le Jura. Auriez-vous quelques minutes pour répondre à mes questions ?', 'Bonjour ! Est-ce que vos chalets en bois sont bien basse consommation avec des repas locaux ?', 'Salut Camille, ça coûte combien quatre jours dans le Jura ?'], explain: b('Polite vous opening, names the eco-stay, and checks availability without repeating printed ad lines.', 'Ouverture formelle au vouvoiement sans répéter les détails déjà imprimés dans l’annonce.') }],
          [1, 'Bonjour Monsieur ! Oui, avec grand plaisir, je suis disponible. Souhaitez-vous venir en couple, en famille ou avec des amis ?', 'Hello Sir! Yes, gladly, I am available. Are you looking to come as a couple, a family, or with friends?'],
          [0, { options: ['Nous serions un petit groupe de quatre adultes. Pourriez-vous d’abord m’indiquer le tarif par personne et s’il existe des frais non inclus comme les draps ou la taxe de séjour ?', 'Nous sommes quatre ! Est-ce que les sorties accompagnées existent toute l’année ?', 'Combien coûtent la randonnée et l’artisanat séparément ?'], explain: b('Answers directly (« quatre adultes ») and probes price + hidden extras via polite B1 conditional.', 'Répond d’abord à sa question puis interroge avec tact sur le prix et les suppléments éventuels.') }],
          [1, 'Le séjour coûte cinq cent quatre-vingts euros tout compris, hormis la taxe de séjour de deux euros par nuit et douze euros si vous louez les draps. Nous limitons les groupes à douze personnes au maximum.', 'The stay costs five hundred eighty euros all-inclusive, except the two-euro-per-night tourist tax and twelve euros if you rent sheets. We limit groups to twelve people at most.'],
          [0, { options: ['Très bien, douze personnes au maximum est idéal ! Qu’en est-il de l’accessibilité des chalets de plain-pied et de la navette depuis la gare la plus proche ?', 'Cinq cent quatre-vingts euros plus douze euros ! Et les groupes sont de combien déjà ?', 'Est-ce que les repas sont faits avec des producteurs locaux ?'], explain: b('Reacts smoothly to group size, then rotates to « Qu’en est-il de… » on accessibility and station transfers.', 'Réagit positivement sur l’effectif puis enchaîne avec « Qu’en est-il de » sur accès plain-pied et navette.') }],
          [1, 'Deux chalets sont entièrement de plain-pied pour l’accessibilité, et une navette gratuite vient vous chercher en gare de Lons-le-Saunier sur réservation. En cas d’annulation à moins de quinze jours, nous proposons un avoir valable dix-huit mois.', 'Two chalets are completely step-free for accessibility, and a free shuttle picks you up at Lons-le-Saunier station upon booking. If canceled under fifteen days, we offer an eighteen-month travel credit.'],
          [0, { options: ['Si je comprends bien, pour être remboursé en espèces, il faut annuler au moins quinze jours avant ? Et notre équipe peut-elle signaler un régime végétarien ?', 'Un avoir de dix-huit mois ! Non merci, au revoir !', 'Où est la gare de Lons-le-Saunier déjà ?'], explain: b('Uses B1 reformulation (« Si je comprends bien… ») on cancellation rules and checks vegetarian diet options.', 'Reformule clairement le délai d’annulation (« Si je comprends bien… ») puis vérifie l’option végétarienne.') }],
          [1, 'Exactement, au-delà de quinze jours le remboursement est intégral, et nos hôtes préparent des menus végétariens sans souci sur préavis de quarante-huit heures.', 'Exactly, beyond fifteen days the refund is full, and our hosts prepare vegetarian menus without issue on forty-eight hours’ notice.'],
          [0, { options: ['Parfait, tout est extrêmement clair ! Je confirme avec mes amis ce soir et je vous rappelle demain pour bloquer le chalet de plain-pied. Merci infiniment, bonne journée Madame !', 'Okay, c’est noté, salut !', 'Pourquoi faut-il prévenir quarante-huit heures avant ?'], explain: b('Summarizes the next step (« bloquer le chalet de plain-pied ») and closes with polished B1 gratitude.', 'Résume la prochaine action concrète et conclut avec élégance et chaleur.') }],
        ],
        true,
      ),
      say(
        'Parfait, tout est extrêmement clair ! Je confirme avec mes amis ce soir et je vous rappelle demain matin pour réserver. Merci infiniment, bonne journée Madame !',
        b('Perfect, everything is extremely clear! I will confirm with my friends tonight and call you back tomorrow morning to book. Thank you infinitely, have a nice day Madam!', 'Parfait, tout est extrêmement clair ! Je confirme avec mes amis ce soir et je vous rappelle demain matin pour réserver. Merci infiniment, bonne journée Madame !'),
        { tip: b('Speak steadily and warmly, letting « Merci infiniment, bonne journée Madame ! » close your B1 call smoothly.', 'Concluez avec aisance et chaleur sur « Merci infiniment, bonne journée Madame ! ». ') },
      ),
    ],
    [
      b('Cover all 5 B1 travel axes smoothly: Prices & Extras, Cancellation & Credits, Group Cap, Access & Shuttle, and Diets.', 'Couvrez les 5 axes B1 : Tarifs/Suppléments, Annulation/Avoir, Effectif, Accès/Navette et Régimes alimentaires.'),
      b('Combine five B1 stems (« Auriez-vous l’amabilité de… », « Qu’en est-il de… », « Dans l’hypothèse où… », « Si je comprends bien… », inversion).', 'Alternez cinq structures B1 sans jamais enchaîner plusieurs « est-ce que » d’affilée.'),
      b('Reformulate key deadlines and refund thresholds aloud to confirm there are no surprises.', 'Reformulez toujours les délais d’annulation ou frais en plus pour valider votre compréhension.'),
    ],
    [
      ['un chalet de plain-pied', b('a step-free / single-level chalet', 'chalet sans escalier d’accès')],
      ['au-delà de quinze jours', b('more than fifteen days ahead', 'plus de quinze jours avant la date prévue')],
      ['bloquer une réservation', b('to hold / lock in a booking', 'confirmer pour garder sa place')],
      ['hormis', b('except for / apart from', 'à l’exception de (synonyme soigné de sauf)')],
      ['merci infiniment', b('thank you so much (formal)', 'remerciement chaleureux et soutenu')],
    ],
  ),
];

export default lessons;
