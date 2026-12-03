import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Early TEF Reading items constantly ask you to match a real person’s budget, schedule, and constraints against short classified ads, community posters, and event flyers. From Québec apartment codes (3 ½, chauffé, éclairé) and French rentals (T2, charges comprises) to local job listings, street-fair posters, and sale flyers, this A1 course teaches you how to eliminate decoys fast.',
    'Les premières questions de compréhension écrite du TEF demandent souvent d’associer les critères d’une personne (budget, horaire, contraintes) à une petite annonce, une affiche de quartier ou un dépliant. Des codes québécois du logement (3 ½, chauffé, éclairé) aux annonces en France (T2, charges comprises), emplois, braderies et événements locaux, ce cours A1 vous apprend à éliminer les pièges rapidement.',
  ),
  outcomes: [
    b('Decode French and Québec housing and part-time job classifieds accurately', 'Décoder sans erreur les petites annonces immobilières et offres d’emploi en France et au Québec'),
    b('Spot the single disqualifying condition when matching four ads to a profile', 'Repérer la seule condition éliminatoire lorsqu’on associe quatre annonces à un profil'),
    b('Extract registration deadlines, rain dates, and age rules from posters and flyers', 'Trouver dates limites, solutions en cas de pluie et conditions d’âge sur les affiches'),
    b('Interpret promotional percentages, club fees, and volunteer requirements quickly', 'Comprendre pourcentages de promotion, cotisations de club et critères de bénévolat'),
  ],
};

const DOC_STUDIO_QC: Doc = {
  look: 'ad',
  title: b('À LOUER - Québec (Quartier Montcalm)', 'À LOUER - Québec (Quartier Montcalm)'),
  text: 'Beau 2 ½ entièrement meublé et rénové, 3e étage.\n• 980 $ / mois, chauffé, éclairé, Internet haute vitesse inclus.\n• Pas d’animaux, immeuble non-fumeur.\n• Arrêt de bus à 2 minutes. Libre le 1er août.',
};

const DOC_LIBRAIRIE_OTTAWA: Doc = {
  look: 'ad',
  title: b('OFFRE D’EMPLOI - Librairie du Canal (Ottawa)', 'OFFRE D’EMPLOI - Librairie du Canal (Ottawa)'),
  text: 'Recherche commis à temps partiel (18 heures / semaine).\nHoraire : jeudi, vendredi et samedi en journée.\nFrançais et anglais exigés. Expérience en vente souhaitée.\nSalaire : 18,50 $ / heure.\nEnvoyez votre CV avant le 20 septembre à emploi@canal.ca.',
};

const DOC_ADS_FOUR_BIKES: Doc = {
  look: 'ad',
  title: b('Petites annonces locales - Choix A à D', 'Petites annonces locales - Choix A à D'),
  text: 'A. Vélo de ville bleu, très bon état, antivol fourni. 140 $. À récupérer le soir.\nB. Cours de guitare particuliers pour débutants. 25 $ / h. Guitare prêtée pendant la leçon.\nC. Table de cuisine en chêne pour 4 personnes. 90 $. Livraison impossible.\nD. Garde d’enfants les mardis et jeudis soir. Voiture personnelle exigée.',
};

const DOC_COLOC_LYON: Doc = {
  look: 'ad',
  title: b('Logements à Lyon - Annonces A à D', 'Logements à Lyon - Annonces A à D'),
  text: 'A. Chambre en colocation, 450 € charges comprises. Fumeurs acceptés, pas d’animaux.\nB. Studio meublé proche métro, 680 € hors charges. Chats bienvenus.\nC. Chambre calme dans T3 non-fumeur, 430 € tout compris. Petit chat accepté.\nD. Colocation centre-ville, 420 €, disponible juillet et août uniquement.',
};

const DOC_FETE_ROSEMONT: Doc = {
  look: 'ad',
  title: b('FÊTE DE QUARTIER - ROSEMONT (Montréal)', 'FÊTE DE QUARTIER - ROSEMONT (Montréal)'),
  text: 'Samedi 14 juin de 11 h à 21 h au Parc Molson.\nConcerts en plein air, jeux gonflables pour enfants, atelier de réparation vélo gratuit.\nBuvette et camions de cuisine de rue sur place.\nEn cas de pluie : événements déplacés au dimanche 15 juin aux mêmes heures.',
};

const DOC_COURS_GATINEAU: Doc = {
  look: 'ad',
  title: b('Centre communautaire de Hull - Cours de français', 'Centre communautaire de Hull - Cours de français'),
  text: 'Sessions de 10 semaines (niveaux A1 et A2).\nMardis et jeudis soir, de 18 h 30 à 20 h 30.\nGratuit pour les résidents permanents ; 120 $ pour les autres statuts.\nInscription obligatoire en personne avant le 25 août avec pièce d’identité.',
};

const DOC_MARCHE_NANTES: Doc = {
  look: 'ad',
  title: b('Ville de Nantes - Marché des producteurs', 'Ville de Nantes - Marché des producteurs'),
  text: 'Tous les samedis matin de 8 h à 13 h, Place Royale.\nFruits bio, fromages de chèvre, pain au levain et miel local.\nAttention : accès piéton uniquement, apportez vos sacs réutilisables (aucun sac plastique distribué).',
};

const DOC_CLUB_LAVAL: Doc = {
  look: 'ad',
  title: b('Club aquatique de Laval - Saison d’automne', 'Club aquatique de Laval - Saison d’automne'),
  text: 'Cotisation trimestrielle : 95 $ pour les résidents de Laval ; 125 $ pour les non-résidents.\nPremière séance d’essai gratuite le mercredi 10 septembre à 19 h.\nCertificat médical demandé uniquement pour le groupe compétition.',
};

const DOC_LIBRAIRIE_PROMO: Doc = {
  look: 'ad',
  title: b('GRANDE BRADERIE - Librairie du Parc', 'GRANDE BRADERIE - Librairie du Parc'),
  text: 'Samedi 21 juin uniquement, de 9 h à 18 h !\n• -30 % sur tous les romans de poche.\n• -50 % dès 3 livres achetés dans le rayon jeunesse.\nOffre non cumulable avec la carte fidélité ou les articles déjà soldés.',
};

const DOC_BENEVOLES_OTTAWA: Doc = {
  look: 'ad',
  title: b('Festival du film francophone d’Ottawa', 'Festival du film francophone d’Ottawa'),
  text: 'RECHERCHE BÉNÉVOLES (18 ans et plus)\nDisponibilité souhaitée : au moins 8 heures entre le 12 et le 18 octobre.\nAccueil du public et contrôle des billets.\nAvantages : repas chauds offerts et accès gratuit à toutes les projections hors service.',
};

const C = 'tef26-ce-02';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-02-l1-housing-job-ads', 'tef26-ce-02-l1-annonces-logement-emploi'],
    b('Housing & job classifieds', 'Petites annonces logement et emploi'),
    b('Decode Québec and French housing codes, included utilities, work hours, and required skills.', 'Décoder les formats de logement au Québec et en France, les charges comprises et les conditions d’emploi.'),
    [
      b('Understand Québec room counts (2 ½, 3 ½) vs French layouts (studio, T2, T3)', 'Comprendre les formats québécois (2 ½, 3 ½) et français (studio, T2, T3)'),
      b('Distinguish included utilities (charges comprises / chauffé, éclairé) from extra costs', 'Distinguer charges comprises (chauffé, éclairé) et frais en supplément'),
      b('Identify work hours (temps partiel), wages, and application methods in job listings', 'Repérer temps de travail, salaire et mode de candidature dans une offre d’emploi'),
    ],
    12,
    [
      exam(
        b('How TEF A1 tests classified ads', 'Les petites annonces en TEF A1'),
        b(
          'Early TEF Reading questions frequently show **short housing or job listings**. Examiners test exact factual details: **Is furniture included? Are utilities extra? Is experience required or merely preferred? How do you apply?**',
          'Les premières questions du TEF CE utilisent souvent de **courtes annonces de logement ou d’emploi**. Elles vérifient des faits précis : **Le logement est-il meublé ? Les charges sont-elles comprises ? L’expérience est-elle exigée ou seulement souhaitée ? Comment postuler ?**',
        ),
      ),
      card(
        b('Housing terms: Canada vs France', 'Annonces immobilières : Canada et France'),
        b(
          'Room labels and utility wording differ slightly between Montréal/Québec and France, and the TEF tests both:',
          'Les mentions de surface et de charges varient légèrement entre le Québec et la France, et le TEF emploie les deux :',
        ),
        {
          table: {
            head: [b('Québec / Canada', 'Québec / Canada'), b('France', 'France'), b('Meaning', 'Signification')],
            rows: [
              ['2 ½ / 3 ½ / 4 ½', 'Studio / T2 / T3', b('Studio / 1-bed / 2-bed flat', 'Studio / 1 chambre / 2 chambres')],
              ['chauffé, éclairé', 'charges comprises (cc)', b('heating & electricity included', 'chauffage et charges inclus')],
              ['non compris / en sus', 'hors charges (hc)', b('extra bills paid by tenant', 'à payer en plus du loyer')],
              ['enquête de crédit', 'dossier + garant', b('tenant screening / guarantor', 'vérification de solvabilité')],
            ],
          },
        },
      ),
      flash(
        b('Core classified ad vocabulary', 'Vocabulaire de base des petites annonces'),
        [
          ['meublé', b('furnished', 'équipé avec lit, table, chaises')],
          ['charges comprises', b('utilities / service charges included', 'loyer incluant eau ou chauffage')],
          ['temps partiel', b('part-time', 'moins d’heures qu’un emploi complet')],
          ['exigé', b('required / mandatory', 'indispensable pour postuler')],
          ['prix négociable / à débattre', b('price negotiable', 'on peut proposer un prix plus bas')],
          ['disponible immédiatement', b('available immediately', 'libre tout de suite')],
        ],
      ),
      doc(
        DOC_STUDIO_QC,
        b('Which statement about this apartment in Québec City is true?', 'Quelle information sur ce logement à Québec est exacte ?'),
        [
          b('Electricity, heating, and internet are already included in the 980 $ rent.', 'Le chauffage, l’électricité et Internet sont déjà compris dans les 980 $.'),
          b('The apartment is unfurnished and available immediately.', 'L’appartement est non meublé et libre tout de suite.'),
          b('Tenants may keep a small indoor cat.', 'Les locataires peuvent garder un petit chat.'),
          b('Public transit is twenty minutes away on foot.', 'L’arrêt de bus est à vingt minutes à pied.'),
        ],
        {
          explain: b('"980 $ / mois, chauffé, éclairé, Internet haute vitesse inclus." Pets and smoking are banned, and it is free August 1.', '« Chauffé, éclairé, Internet inclus » couvre chauffage et électricité. Pas d’animaux, meublé, bus à 2 minutes.'),
        },
      ),
      doc(
        DOC_LIBRAIRIE_OTTAWA,
        b('Who can apply for this bookstore job in Ottawa?', 'Qui peut postuler à cette offre de la librairie d’Ottawa ?'),
        [
          b('Someone who speaks French and English and can work Thursdays to Saturdays, even with no sales experience.', 'Une personne bilingue disponible du jeudi au samedi, même sans expérience en vente.'),
          b('Someone who only speaks French and works Monday mornings.', 'Une personne qui parle seulement français et travaille le lundi matin.'),
          b('Only candidates with five years of mandatory bookstore experience.', 'Uniquement les personnes ayant une expérience obligatoire en librairie.'),
          b('Someone wishing to apply in October by phone.', 'Une personne souhaitant téléphoner en octobre.'),
        ],
        {
          explain: b('Bilingualism is required ("exigés"), whereas sales experience is only desired ("souhaitée"). Apply by email before September 20.', 'Le bilinguisme est exigé, mais l’expérience est seulement souhaitée (« souhaitée ») ; candidature par courriel avant le 20 septembre.'),
        },
      ),
      sort(
        b('Sort each ad phrase into Housing ad or Job ad.', 'Classez chaque mention : Annonce de logement ou Offre d’emploi.'),
        [b('Housing ad', 'Annonce de logement'), b('Job ad', 'Offre d’emploi')],
        [
          ['3 ½ au 2e étage, balcon', 0],
          ['Temps partiel, 18 h / semaine', 1],
          ['Chauffé, eau chaude incluse', 0],
          ['Envoyez votre CV par courriel', 1],
          ['Pas d’animaux, non-fumeur', 0],
          ['Expérience souhaitée, 18,50 $ / h', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['cc (charges comprises)', b('utilities included', 'frais inclus dans le loyer')],
          ['CDI', b('permanent job contract', 'contrat à durée indéterminée')],
          ['T2', b('1-bedroom flat (France)', 'salon + 1 chambre fermée')],
          ['permis B', b('car driving licence', 'autorisation de conduire une voiture')],
          ['à saisir', b('great bargain / grab it fast', 'bonne occasion à prendre vite')],
        ],
      ),
      gap(
        P.completeText,
        'Studio ___ à louer près du métro, loyer toutes charges ___ , ___ dès le 1er septembre.',
        [['meublé'], ['comprises'], ['disponible']],
        {
          choices: [
            ['meublé', 'bilingue', 'salarié'],
            ['comprises', 'exigées', 'refusées'],
            ['disponible', 'interdit', 'fermé'],
          ],
          explain: b('Furnished (meublé) studio, utilities included (comprises), available (disponible) September 1.', 'Studio meublé, charges comprises, disponible le 1er septembre.'),
        },
      ),
      ord(
        P.order,
        'Le loyer comprend le chauffage mais pas l’électricité.',
        {
          tr: b('The rent includes heating but not electricity.', 'Le loyer comprend le chauffage mais pas l’électricité.'),
          extra: ['jamais'],
          explain: b('Le loyer comprend le chauffage + mais pas + l’électricité.', 'Le groupe négatif bref « mais pas » relie ce qui est inclus à ce qui reste exclu.'),
        },
      ),
      mc(
        P.read,
        [
          b('No, because she wants an unfurnished flat and DOC_STUDIO_QC is fully furnished.', 'Non, car elle cherche un logement vide et le studio est entièrement meublé.'),
          b('Yes, because the studio accepts dogs and cats.', 'Oui, car le studio accepte les animaux.'),
          b('Yes, because she needs it in August and it has no furniture.', 'Oui, car il est libre en août et sans meubles.'),
          b('No, because there is no bus stop nearby.', 'Non, car il n’y a pas d’arrêt de bus proche.'),
        ],
        {
          fr: 'Nadia cherche un petit logement non meublé à Québec. L’annonce DOC_STUDIO_QC (Quartier Montcalm) lui convient-elle ?',
          explain: b('DOC_STUDIO_QC states "entièrement meublé", which clashes with Nadia’s need for an unfurnished flat.', 'L’annonce indique « entièrement meublé », ce qui ne correspond pas à la demande de Nadia.'),
        },
      ),
      conj(
        'chercher',
        b('Present tense (searching for housing or work)', 'Présent (chercher un logement ou un emploi)'),
        [
          ['je', 'cherche'],
          ['tu', 'cherches'],
          ['il / elle', 'cherche'],
          ['nous', 'cherchons'],
          ['vous', 'cherchez'],
          ['ils / elles', 'cherchent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb essential in TEF ad prompts: "Marc cherche un appartement…"', 'Verbe régulier en -er présent dans presque toutes les consignes d’annonces du TEF.'),
        },
      ),
    ],
    [
      b('In Québec, 2 ½ = studio, 3 ½ = 1 bedroom; chauffé = heat included, éclairé = electricity included.', 'Au Québec, 2 ½ = studio, 3 ½ = 1 chambre ; chauffé = chauffage inclus, éclairé = électricité incluse.'),
      b('Separate "exigé" (mandatory) from "souhaité" (preferred, not strictly required) in job ads.', 'Distinguez « exigé » (obligatoire) et « souhaité » (préféré, non bloquant) dans les offres d’emploi.'),
      b('Check availability dates and pet/smoking rules before matching an ad to a buyer or tenant.', 'Vérifiez toujours date de disponibilité et interdictions (animaux, fumeur) avant de valider une annonce.'),
      b('Watch how applications must be sent: email (par courriel) vs phone vs in person.', 'Notez le mode de réponse exigé : par courriel, par téléphone ou en personne.'),
    ],
    [
      ['un logement 2 ½', b('a studio apartment (Québec)', 'studio avec cuisine et salle de bain')],
      ['éclairé', b('electricity included in rent (Québec)', 'électricité comprise dans le loyer')],
      ['un commis', b('a store clerk / assistant', 'employé de vente ou de bureau')],
      ['souhaité', b('preferred / desired (not mandatory)', 'apprécié mais pas obligatoire')],
      ['un CV (curriculum vitae)', b('a résumé / CV', 'document résumant études et expériences')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-02-l2-matching-profiles-traps', 'tef26-ce-02-l2-associer-profil-et-pieges'],
    b('Matching profiles & avoiding decoys', 'Associer un profil et éviter les pièges'),
    b('Eliminate four-option ad decoys quickly by spotting the single hidden restriction.', 'Éliminer vite les fausses pistes dans les séries de 4 annonces grâce au repérage des restrictions.'),
    [
      b('Apply a 3-point checklist (budget, timing, condition) to 4-ad TEF items', 'Appliquer une grille en 3 points (budget, disponibilité, contrainte) sur 4 annonces'),
      b('Spot disqualifying phrases like "livraison impossible" or "voiture exigée"', 'Repérer les clauses bloquantes comme « livraison impossible » ou « voiture exigée »'),
      b('Translate everyday needs ("sans voiture") into ad clues ("près du métro")', 'Relier un besoin courant (« sans voiture ») à l’indice exact (« près du métro »)'),
    ],
    12,
    [
      trap(
        b('The "3 out of 4 criteria match" trap', 'Le piège des 3 critères sur 4'),
        b(
          'In TEF ad-matching questions, distractors deliberately match **almost everything** the person wants and hide **one disqualifying word** at the end: the price fits, the neighbourhood fits, the move-in date fits, and then the last two words say **pas d’animaux** or **juillet-août uniquement**! Never stop reading halfway through an ad.',
          'Dans les questions d’association d’annonces du TEF, les distracteurs respectent volontairement **presque tous** les critères du profil et cachent **un seul mot éliminatoire** à la fin : bon prix, bon quartier, bonne date, puis **pas d’animaux** ou **juillet-août uniquement** ! Lisez toujours l’annonce jusqu’au dernier mot.',
        ),
      ),
      tip(
        b('The 3-Check Elimination Matrix', 'La méthode d’élimination en 3 vérifications'),
        b(
          'Read the persona first and write/hold 3 quick tags in mind:\n1. **Budget / Pay**: max rent or min salary?\n2. **Timing**: weekdays, evenings, immediate, permanent?\n3. **Deal-breaker**: pet, licence, beginner level, delivery, equipment included?\nCross out any option failing even one tag.',
          'Lisez d’abord le portrait de la personne avec 3 étiquettes en tête :\n1. **Budget / Salaire** : loyer max ou salaire min ?\n2. **Horaire / Durée** : soir, week-end, permanent, immédiat ?\n3. **Contrainte** : animal, permis, niveau débutant, livraison, matériel prêté ?\nBarrez toute annonce qui échoue sur un seul point.',
        ),
      ),
      flash(
        b('Restrictions & offer conditions vocabulary', 'Mots des restrictions et conditions'),
        [
          ['strictement réservé aux', b('strictly limited to', 'ouvert uniquement à ce groupe')],
          ['matériel fourni / prêté', b('equipment provided / loaned', 'pas besoin d’acheter le matériel')],
          ['débutants acceptés', b('beginners welcome', 'aucune expérience demandée')],
          ['livraison impossible', b('no delivery (pick-up only)', 'il faut venir chercher l’objet')],
          ['sur inscription', b('registration required', 'il faut s’inscrire avant')],
          ['places limitées', b('limited spots available', 'nombre d’inscriptions restreint')],
        ],
      ),
      doc(
        DOC_ADS_FOUR_BIKES,
        b('Karim wants to learn an instrument from scratch and does not own one yet. Which ad fits him?', 'Karim veut apprendre un instrument en partant de zéro et n’en possède pas encore. Quelle annonce lui convient ?'),
        [
          b('Ad B', 'L’annonce B'),
          b('Ad A', 'L’annonce A'),
          b('Ad C', 'L’annonce C'),
          b('Ad D', 'L’annonce D'),
        ],
        {
          explain: b('Ad B offers beginner guitar lessons ("pour débutants") and lends an instrument ("Guitare prêtée pendant la leçon").', 'L’annonce B s’adresse aux débutants et précise que la guitare est prêtée pendant le cours.'),
        },
      ),
      doc(
        DOC_COLOC_LYON,
        b('Léa has a small cat, does not smoke, has a 450 € total budget, and plans to stay all year. Which ad works?', 'Léa a un petit chat, ne fume pas, dispose de 450 € tout compris max et reste toute l’année. Quelle annonce choisir ?'),
        [
          b('Ad C', 'L’annonce C'),
          b('Ad A', 'L’annonce A'),
          b('Ad B', 'L’annonce B'),
          b('Ad D', 'L’annonce D'),
        ],
        {
          explain: b('Ad A bans pets; Ad B costs 680 € plus bills; Ad D is summer only; Ad C is 430 € all-in, non-smoking, and accepts a small cat!', 'A refuse les animaux ; B coûte 680 € hors charges ; D ne dure que deux mois ; seule C réunit 430 € cc, non-fumeur et petit chat accepté.'),
        },
      ),
      mc(
        P.read,
        [
          b('She cannot apply because a driving licence is required.', 'Elle ne peut pas postuler car le permis de conduire est exigé.'),
          b('She can apply because the hours are early in the morning.', 'Elle peut postuler car les horaires sont tôt le matin.'),
          b('She can take the job using the metro.', 'Elle peut faire ce travail en métro.'),
          b('Driving licence is only optional here.', 'Le permis est simplement souhaité ici.'),
        ],
        {
          fr: 'Annonce : « Livreur(euse) en boulangerie, 6 h - 12 h du mardi au samedi, permis B exigé. » Sophie est libre tôt le matin mais n’a pas de permis de conduire. Peut-elle postuler ?',
          explain: b('"Permis B exigé" makes having a driving licence mandatory, so she is disqualified despite matching the hours.', '« Permis B exigé » est une condition obligatoire ; Sophie ne remplit pas ce critère.'),
        },
      ),
      gap(
        P.completeText,
        'Cette offre ne ___ pas à Paul car les chiens sont ___ et le permis de conduire est ___ pour les livraisons.',
        [['convient'], ['refusés'], ['exigé']],
        {
          choices: [
            ['convient', 'loue', 'achète'],
            ['refusés', 'prêtés', 'inclus'],
            ['exigé', 'offert', 'gratuit'],
          ],
          explain: b('Convenir à = to suit; refusés = not allowed; exigé = mandatory.', 'Cette offre ne convient pas, les chiens sont refusés et le permis est exigé.'),
        },
      ),
      sort(
        b('Sort each ad clue into Mandatory condition or Optional / Advantage.', 'Classez chaque mention : Condition obligatoire ou Avantage / Optionnel.'),
        [b('Mandatory condition', 'Condition obligatoire'), b('Optional / Advantage', 'Avantage / Optionnel')],
        [
          ['Permis de conduire exigé', 0],
          ['Expérience souhaitée', 1],
          ['Carte étudiante obligatoire', 0],
          ['Matériel prêté gratuitement', 1],
          ['Non-fumeur uniquement', 0],
          ['Prix négociable', 1],
        ],
      ),
      ord(
        P.order,
        'Cette annonce ne convient pas car les animaux sont interdits.',
        {
          tr: b('This ad is unsuitable because pets are forbidden.', 'Cette annonce ne convient pas car les animaux sont interdits.'),
          extra: ['toujours'],
          explain: b('Main negative clause (Cette annonce ne convient pas) + car + reason.', 'Cette annonce ne convient pas + car + justification.'),
        },
      ),
      pairs(
        P.match,
        [
          ['sans voiture', b('near the metro / bus', 'près du métro ou du bus')],
          ['budget serré', b('negotiable / all-in price', 'prix négociable ou tout compris')],
          ['travaille en journée', b('evening or weekend class', 'cours du soir ou du week-end')],
          ['vrai débutant', b('no prerequisite / gear loaned', 'aucun prérequis, matériel prêté')],
          ['besoin urgent', b('available immediately', 'disponible tout de suite')],
        ],
      ),
      dict(
        'L’appartement est libre à partir du premier septembre.',
        {
          voice: 'f',
          hint: b('Watch "à partir du" and "premier septembre".', 'Attention à « à partir du » et « premier septembre ».'),
        },
      ),
    ],
    [
      b('Always read a classified ad to the very last word: deal-breakers often sit in the final line.', 'Lisez toujours une annonce jusqu’au bout : la clause bloquante se cache souvent à la dernière ligne.'),
      b('If an ad misses even ONE requirement of the persona (budget, pet, licence, duration), eliminate it.', 'Si une annonce rate UN seul critère de la personne (budget, animal, permis, durée), éliminez-la.'),
      b('Distinguish "prêté / fourni" (no need to buy equipment) from "à apporter" (bring your own).', 'Distinguez « prêté / fourni » (fourni sur place) et « à apporter » (à vos frais).'),
      b('Match persona clues to synonyms: no car -> near metro; tight budget -> charges comprises.', 'Reliez les indices par synonymes : sans voiture -> proche métro ; budget serré -> charges comprises.'),
    ],
    [
      ['convenir à quelqu’un', b('to suit someone', 'correspondre aux besoins d’une personne')],
      ['à récupérer sur place', b('to be picked up in person', 'l’acheteur vient chercher l’objet')],
      ['tout compris', b('all inclusive', 'avec toutes les charges incluses')],
      ['un prérequis', b('a prerequisite', 'condition demandée avant de commencer')],
      ['prêté', b('lent / loaned for free', 'mis à disposition temporairement')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-02-l3-posters-event-flyers', 'tef26-ce-02-l3-affiches-et-tracts-culturels'],
    b('Posters, event flyers & weather rules', 'Affiches, dépliants et météo'),
    b('Extract dates, rain backup plans, resident eligibility, and registration steps from local posters.', 'Repérer dates, plans en cas de pluie, conditions de résidence et démarches d’inscription sur les affiches.'),
    [
      b('Read community festival and municipal market posters under a 45-second timer', 'Lire affiches de fête de quartier et marchés locaux en moins de 45 secondes'),
      b('Spot weather-backup plans ("en cas de pluie") and eco-rules ("sacs réutilisables")', 'Repérer les plans de secours (« en cas de pluie ») et consignes écologiques'),
      b('Verify residency eligibility and registration deadlines on community flyers', 'Vérifier conditions de statut et dates limites sur les dépliants de cours'),
    ],
    13,
    [
      exam(
        b('Timed flyer reading: Who, When, Where, What if?', 'Lecture chronométrée d’affiches : Qui, Quand, Où, Et si… ?'),
        b(
          'Community posters on the TEF pack lots of information into five short lines. Under the timer, locate: **1) Event date & backup date**, **2) Who pays vs who gets in free**, and **3) What visitors must bring or do ahead of time**.',
          'Les affiches et dépliants du TEF condensent beaucoup d’informations en cinq lignes. Sous le chronomètre, cherchez : **1) date principale et date de repli**, **2) qui paie ou entre gratuitement**, **3) ce qu’il faut apporter ou réserver**.',
        ),
      ),
      doc(
        DOC_FETE_ROSEMONT,
        b('What happens if it rains on Saturday June 14?', 'Que se passe-t-il s’il pleut le samedi 14 juin ?'),
        [
          b('The festival takes place on Sunday June 15 at the same hours.', 'La fête a lieu le dimanche 15 juin aux mêmes heures.'),
          b('The concerts move inside a nearby school gym on Saturday.', 'Les concerts ont lieu dans un gymnase scolaire le samedi.'),
          b('Everything is cancelled for the entire summer.', 'Tout est annulé pour tout l’été.'),
          b('Only the bike repair workshop happens on Saturday afternoon.', 'Seul l’atelier vélo est maintenu le samedi après-midi.'),
        ],
        {
          timer: 40,
          explain: b('"En cas de pluie : événements déplacés au dimanche 15 juin aux mêmes heures."', 'En cas de pluie, tout est reporté au dimanche 15 juin de 11 h à 21 h.'),
        },
      ),
      doc(
        DOC_COURS_GATINEAU,
        b('How must a permanent resident register for the French course in Hull?', 'Comment un résident permanent doit-il s’inscrire au cours de français à Hull ?'),
        [
          b('By going in person before August 25 with an ID document, paying nothing.', 'En se présentant en personne avant le 25 août avec une pièce d’identité, gratuitement.'),
          b('By registering online and paying 120 $.', 'En s’inscrivant en ligne et en payant 120 $.'),
          b('By arriving directly on Tuesday evening in September without registering.', 'En venant directement mardi soir en septembre sans inscription.'),
          b('Only permanent residents may attend, and it costs 120 $.', 'Seuls les résidents permanents sont admis pour 120 $.'),
        ],
        {
          timer: 45,
          explain: b('Permanent residents pay 0 $ ("Gratuit pour les résidents permanents"), and everyone must register in person ("en personne") before August 25 with ID.', 'Gratuit pour les résidents permanents, et inscription obligatoire en personne avec pièce d’identité avant le 25 août.'),
        },
      ),
      doc(
        DOC_MARCHE_NANTES,
        b('What should shoppers bring to this Saturday market in Nantes?', 'Que doivent apporter les clients à ce marché du samedi à Nantes ?'),
        [
          b('Their own reusable shopping bags', 'Leurs propres sacs réutilisables'),
          b('Cash only because cards are banned', 'Uniquement des espèces car la carte est refusée'),
          b('A bicycle to enter the square', 'Un vélo pour entrer sur la place'),
          b('Nothing, plastic bags are handed out at every stall', 'Rien, des sacs en plastique sont distribués partout'),
        ],
        {
          timer: 40,
          explain: b('The notice warns: "apportez vos sacs réutilisables (aucun sac plastique distribué)".', 'L’affiche demande d’apporter des sacs réutilisables car aucun sac plastique n’est distribué.'),
        },
      ),
      dlg(
        b('Reading the street-fair poster with a neighbour', 'Lire l’affiche de la fête avec une voisine'),
        b('Camille and Lucas look at DOC_FETE_ROSEMONT and double-check what to bring for Saturday.', 'Camille et Lucas regardent l’affiche de la fête de Rosemont et vérifient les détails pratiques.'),
        [['Lucas', 'm'], ['Camille', 'f']],
        [
          [0, 'Tu as vu l’affiche pour la fête de quartier au parc Molson samedi ?', 'Did you see the poster for the neighbourhood fair at Parc Molson on Saturday?'],
          [1, 'Oui, génial ! Mon fils veut apporter son vélo à l’atelier de réparation. Ça coûte combien ?', 'Yes, great! My son wants to bring his bike to the repair workshop. How much does it cost?'],
          [0, {
            options: [
              'C’est gratuit ! Et s’il pleut samedi, tout est reporté au lendemain aux mêmes heures.',
              'Ça coûte dix dollars, et s’il pleut la fête est annulée.',
              'C’est ouvert seulement le dimanche soir.',
            ],
            explain: b('The flyer says "atelier de réparation vélo gratuit" and "déplacés au dimanche 15 juin" if it rains.', 'L’affiche indique que l’atelier vélo est gratuit et qu’en cas de pluie tout passe au dimanche 15 juin.'),
          }],
          [1, 'Parfait, on pourra aussi manger sur place aux camions de cuisine de rue !', 'Great, we can also eat there at the food trucks!'],
        ],
      ),
      dict(
        'En cas de pluie, la fête aura lieu dans le gymnase municipal.',
        {
          voice: 'f2',
          hint: b('Notice "aura lieu" (future of avoir lieu) and "gymnase".', 'Attention à « aura lieu » et « gymnase ».'),
        },
      ),
      gap(
        P.completeText,
        'En raison de la météo, le concert est ___ à dimanche. L’___ préalable reste obligatoire, mais l’entrée demeure ___ pour les enfants.',
        [['reporté'], ['inscription'], ['gratuite']],
        {
          choices: [
            ['reporté', 'vendu', 'fermé'],
            ['inscription', 'buvette', 'pluie'],
            ['gratuite', 'payante', 'exigée'],
          ],
          explain: b('Postponed (reporté) to Sunday; prior registration (inscription) required; free (gratuite) for children.', 'Concert reporté à dimanche, inscription préalable, entrée gratuite.'),
        },
      ),
      sort(
        b('Sort each flyer phrase into Schedule / Weather or Registration / Cost.', 'Classez : Horaire / Météo ou Inscription / Tarif.'),
        [b('Schedule / Weather', 'Horaire / Météo'), b('Registration / Cost', 'Inscription / Tarif')],
        [
          ['En cas de pluie, reporté au 15 juin', 0],
          ['Gratuit pour les résidents permanents', 1],
          ['Mardis et jeudis de 18 h 30 à 20 h 30', 0],
          ['Inscription en personne avant le 25 août', 1],
          ['Tous les samedis matin de 8 h à 13 h', 0],
          ['120 $ pour les autres statuts', 1],
        ],
      ),
      ord(
        P.order,
        'Les inscriptions se font en ligne avant vendredi soir.',
        {
          tr: b('Registrations take place online before Friday evening.', 'Les inscriptions se font en ligne avant vendredi soir.'),
          extra: ['hier'],
          explain: b('Subject (Les inscriptions) + reflexive verb (se font) + method (en ligne) + deadline (avant vendredi soir).', 'Les inscriptions se font + manière + échéance.'),
        },
      ),
      pairs(
        P.match,
        [
          ['en cas de pluie', b('in case of rain', 's’il pleut')],
          ['en plein air', b('outdoors', 'à l’extérieur, dehors')],
          ['une buvette', b('a refreshment stand', 'stand pour acheter boissons et collations')],
          ['sur place', b('on site / at the venue', 'directement au lieu de l’événement')],
        ],
      ),
      say(
        'Est-ce que l’atelier vélo est gratuit pour les enfants de dix ans ?',
        b('Is the bike workshop free for ten-year-old children?', 'Est-ce que l’atelier vélo est gratuit pour les enfants de dix ans ?'),
        { tip: b('Keep clear liaison in "les_enfants" and "dix_ans" (di-zans).', 'Pensez aux liaisons « les_enfants » et « dix_ans ».') },
      ),
    ],
    [
      b('Look for "en cas de pluie" on outdoor posters: it tells you whether the event moves indoors or to another day.', 'Cherchez « en cas de pluie » sur les affiches en plein air : cela précise s’il y a un repli ou un report.'),
      b('Check HOW registration works: "en personne", "en ligne", or "par téléphone", plus the deadline.', 'Vérifiez COMMENT s’inscrire (« en personne », « en ligne », « par téléphone ») et la date limite.'),
      b('Notice who gets a special rate: permanent residents vs other statuses, children vs adults.', 'Repérez les catégories tarifaires : résidents permanents, autres statuts, enfants ou adultes.'),
      b('Common poster terms: buvette (refreshments), camions de cuisine de rue (food trucks), sacs réutilisables.', 'Mots courants d’affiches : buvette, camions de cuisine de rue, sacs réutilisables.'),
    ],
    [
      ['un dépliant', b('a flyer / brochure', 'document papier plié informant sur une activité')],
      ['en plein air', b('outdoors / open-air', 'à l’extérieur')],
      ['une buvette', b('a refreshment stall', 'petit comptoir vendant boissons et snacks')],
      ['reporté', b('postponed / rescheduled', 'déplacé à une date ultérieure')],
      ['en personne', b('in person', 'en se déplaçant soi-même sur place')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-02-l4-clubs-workshops-sports', 'tef26-ce-02-l4-clubs-ateliers-et-benevolat'],
    b('Clubs, sales flyers & volunteer calls', 'Clubs, promotions et bénévolat'),
    b('Read sports club registrations, store sale percentages, and festival volunteer flyers accurately.', 'Lire fiches d’inscription de club sportif, promotions commerciales et appels aux bénévoles.'),
    [
      b('Distinguish "tout à -30 %" from conditional discounts like "dès 3 livres achetés"', 'Distinguer « tout à -30 % » des remises conditionnelles « dès 3 livres achetés »'),
      b('Identify exclusions ("non cumulable", "sauf articles déjà soldés") on commercial posters', 'Repérer les exclusions (« non cumulable », « articles déjà soldés ») sur les affiches'),
      b('Check volunteer age minimums, time commitments, and benefits on event flyers', 'Vérifier âge minimum, heures demandées et avantages sur un appel aux bénévoles'),
    ],
    13,
    [
      card(
        b('Club fees, discounts & volunteer flyers', 'Cotisations, rabais et bénévolat'),
        b(
          'Commercial and club posters rely on **thresholds** and **exceptions**:\n• **Dès 3 articles achetés**: only starts when you buy 3 or more.\n• **Offre non cumulable**: cannot be combined with a loyalty card or another discount.\n• **Première séance d’essai gratuite**: you can try once before paying the membership fee (**cotisation**).\n• **Bénévoles**: unpaid helpers who often receive perks (meals, free show tickets).',
          'Les tracts de clubs et commerces reposent sur des **seuils** et **exclusions** :\n• **Dès 3 articles achetés** : valable seulement à partir de 3 articles.\n• **Offre non cumulable** : impossible d’ajouter une autre réduction ou carte fidélité.\n• **Première séance d’essai gratuite** : on teste une fois avant de payer la **cotisation**.\n• **Bénévoles** : volontaires non payés recevant souvent des avantages (repas, entrées offertes).',
        ),
      ),
      flash(
        b('Club, promotion & volunteer terms', 'Mots des clubs, rabais et bénévolat'),
        [
          ['une cotisation', b('membership fee / dues', 'somme payée pour adhérer à un club')],
          ['une séance d’essai', b('a trial session', 'premier cours pour tester l’activité')],
          ['non cumulable', b('cannot be combined (with other offers)', 'ne s’ajoute pas à un autre rabais')],
          ['dès (3 livres)', b('starting from (3 books)', 'à partir de cette quantité')],
          ['un bénévole', b('a volunteer', 'personne qui aide gratuitement')],
          ['un certificat médical', b('a medical certificate', 'attestation du médecin pour faire un sport')],
        ],
      ),
      doc(
        DOC_CLUB_LAVAL,
        b('A Laval resident wants to join the beginner recreational swim group (not competition). Which statement is true?', 'Un habitant de Laval veut s’inscrire au groupe de natation loisir (hors compétition). Quelle phrase est exacte ?'),
        [
          b('He can try the first session free on September 10 and needs no medical certificate.', 'Il peut faire un essai gratuit le 10 septembre et n’a pas besoin de certificat médical.'),
          b('He must pay 125 $ per term and bring a medical certificate.', 'Il doit payer 125 $ par trimestre avec un certificat médical obligatoire.'),
          b('He pays 95 $ even for the very first trial session.', 'Il paie 95 $ dès la toute première séance d’essai.'),
          b('Non-residents pay less than Laval residents.', 'Les non-résidents paient moins cher que les habitants de Laval.'),
        ],
        {
          timer: 45,
          explain: b('Laval residents pay 95 $, the September 10 trial is free, and the medical certificate is only for competition.', 'Le résident de Laval paie 95 $, profite de la séance d’essai gratuite du 10 septembre et n’a pas besoin de certificat hors compétition.'),
        },
      ),
      doc(
        DOC_LIBRAIRIE_PROMO,
        b('A customer buys two pocket novels and one already discounted comic book with her loyalty card on Saturday. What discount applies?', 'Une cliente achète deux romans de poche et une bande dessinée déjà soldée avec sa carte fidélité samedi. Quelle remise s’applique ?'),
        [
          b('Only the two pocket novels get 30 % off, with no extra loyalty-card discount.', 'Seuls les deux romans de poche ont -30 %, sans remise supplémentaire de carte fidélité.'),
          b('All three books get 50 % off.', 'Les trois livres bénéficient de -50 %.'),
          b('She gets 30 % off plus her loyalty-card discount.', 'Elle cumule -30 % et sa carte fidélité.'),
          b('The sale continues all next week.', 'La promotion dure toute la semaine suivante.'),
        ],
        {
          timer: 45,
          explain: b('Pocket novels are -30 %, -50 % requires 3 youth books, already-discounted items are excluded, and the offer is non-combinable with the loyalty card.', 'Les romans de poche ont -30 % ; l’article déjà soldé est exclu et l’offre n’est pas cumulable avec la carte fidélité.'),
        },
      ),
      doc(
        DOC_BENEVOLES_OTTAWA,
        b('What do volunteers at this Ottawa film festival receive?', 'Que reçoivent les bénévoles de ce festival du film à Ottawa ?'),
        [
          b('Free hot meals and free admission to screenings when off duty', 'Des repas chauds gratuits et l’accès gratuit aux séances hors service'),
          b('An hourly wage of 18 $ plus free meals', 'Un salaire de 18 $ de l’heure et les repas'),
          b('Admission only to one movie at the end of October', 'Une seule entrée gratuite à la fin du mois d’octobre'),
          b('Volunteers under 16 are specially encouraged to apply', 'Les jeunes de moins de 16 ans sont prioritaires'),
        ],
        {
          timer: 45,
          explain: b('Volunteers must be 18+ and unpaid, receiving hot meals ("repas chauds offerts") and free access to films when off shift ("hors service").', 'Les bénévoles (18 ans+) ont des repas chauds offerts et l’accès gratuit aux projections hors service.'),
        },
      ),
      mc(
        P.read,
        [
          b('Some items may be only 10 % off; only selected items reach 50 % off.', 'Certains articles peuvent n’être réduits que de 10 % ; seuls certains atteignent 50 %.'),
          b('Every item in the entire store is half price.', 'Tout le magasin est vendu à moitié prix.'),
          b('Customers receive 50 € cash at the door.', 'Les clients reçoivent 50 € à l’entrée.'),
          b('The discount doubles on Sundays.', 'La remise double le dimanche.'),
        ],
        {
          fr: 'Sur une vitrine de magasin, on lit : « Soldes d’hiver : jusqu’à -50 % sur une sélection d’articles ». Que garantit exactement cette affiche ?',
          explain: b('"Jusqu’à -50 %" means "up to 50 % off" on selected items, NOT everything at half price!', '« Jusqu’à -50 % » indique le rabais maximum sur certains articles, pas sur tout le magasin.'),
        },
      ),
      dict(
        'La première séance d’essai est gratuite sans engagement.',
        {
          voice: 'm',
          hint: b('Watch "d’essai" and "sans engagement".', 'Attention à « d’essai » et « sans engagement ».'),
        },
      ),
      gap(
        P.completeText,
        'La ___ annuelle est plus basse pour les ___ de la ville, et une première séance d’___ est offerte en septembre.',
        [['cotisation'], ['résidents'], ['essai']],
        {
          choices: [
            ['cotisation', 'braderie', 'projection'],
            ['résidents', 'bénévoles', 'romans'],
            ['essai', 'horaire', 'achat'],
          ],
          explain: b('Annual membership fee (cotisation) is lower for residents (résidents), and a free trial (essai) session is offered.', 'La cotisation est plus basse pour les résidents, avec une séance d’essai offerte.'),
        },
      ),
      ord(
        P.order,
        'Cette offre n’est pas valable sur les articles déjà soldés.',
        {
          tr: b('This offer is not valid on already discounted items.', 'Cette offre n’est pas valable sur les articles déjà soldés.'),
          extra: ['toujours'],
          explain: b('Cette offre n’est pas valable + sur + les articles déjà soldés.', 'Structure négative des conditions promotionnelles : n’est pas valable sur…'),
        },
      ),
      conj(
        'choisir',
        b('Present tense (picking an option or course)', 'Présent (choisir un atelier ou une offre)'),
        [
          ['je', 'choisis'],
          ['tu', 'choisis'],
          ['il / elle', 'choisit'],
          ['nous', 'choisissons'],
          ['vous', 'choisissez'],
          ['ils / elles', 'choisissent'],
        ],
        {
          given: [0, 4],
          explain: b('Regular -ir verb (-iss- in plural): nous choisissons, vous choisissez, ils choisissent.', 'Verbe régulier en -ir avec -iss- au pluriel : nous choisissons, vous choisissez.'),
        },
      ),
      tip(
        b('Read numbers and scope together: "dès", "jusqu’à", "au moins"', 'Liez chiffres et portée : « dès », « jusqu’à », « au moins »'),
        b(
          'Numbers on flyers always depend on their preposition: **jusqu’à -50 %** = maximum ceiling; **dès 3 articles** = minimum threshold to trigger the discount; **au moins 8 heures** = minimum volunteer hours required.',
          'Sur une affiche, un chiffre dépend toujours du mot qui l’introduit : **jusqu’à -50 %** = plafond maximal ; **dès 3 articles** = seuil minimum pour obtenir la remise ; **au moins 8 heures** = durée minimale demandée.',
        ),
      ),
    ],
    [
      b('"Tout à -30 %" applies across the range; "jusqu’à -50 %" only applies up to 50 % on select items.', '« Tout à -30 % » concerne toute la gamme ; « jusqu’à -50 % » indique un maximum sur certains articles.'),
      b('"Non cumulable" prevents stacking a promo with loyalty cards or already reduced items.', '« Non cumulable » empêche d’additionner la remise avec une carte fidélité ou d’autres soldes.'),
      b('Club flyers separate trial sessions (gratuit), member dues (cotisation), and resident rates.', 'Les tracts de clubs distinguent séance d’essai, cotisation et tarif résident / non-résident.'),
      b('Volunteer flyers always specify age minimum, minimum hours, and non-cash perks.', 'Les appels aux bénévoles précisent âge minimum, nombre d’heures et avantages offerts.'),
    ],
    [
      ['une braderie', b('a big clearance sale / street market', 'vente à prix très réduits')],
      ['non cumulable', b('not combinable with other discounts', 'ne peut pas s’additionner à une autre offre')],
      ['hors service', b('off duty (or out of order on machines)', 'en dehors des heures de travail')],
      ['une cotisation', b('a membership fee', 'paiement pour faire partie d’un club')],
      ['sans engagement', b('with no obligation to continue', 'libre d’arrêter après l’essai')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-02-l5-devoir-note-tef', 'tef26-ce-02-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Ads & Flyers', 'Devoir noté type TEF : annonces et affiches'),
    b('Pass a timed TEF-style assessment on classifieds, job postings, workshops, holiday rentals, and a 4-ad matching matrix.', 'Réussir une évaluation chronométrée type TEF sur petites annonces, emplois, ateliers, chalets et association de profil.'),
    [
      b('Solve 8 timed TEF A1 ad and flyer items cleanly under exam timing', 'Résoudre 8 questions chronométrées de niveau A1 dans le rythme du TEF'),
      b('Handle seasonal work, workshop deadlines, and blood-drive eligibility rules', 'Comprendre offres saisonnières, délais de réservation et critères d’éligibilité'),
      b('Select the single valid housing ad out of four competing offers in the capstone test', 'Sélectionner la seule annonce de logement valide parmi quatre dans la synthèse finale'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Classified Ads, Posters & Event Flyers', 'Devoir noté type TEF : petites annonces, affiches et dépliants'),
        b(
          '**TEF Exam Rules**: 40 MCQs in 60 min on test day, free navigation, **zero penalty for guessing**. Complete these timed A1 ads (40-55 s each) and the 4-ad matching capstone without falling for single-word traps like **prix ferme**, **draps non fournis**, or **animaux refusés**.',
          '**Règles du TEF** : 40 QCM en 60 min le jour J, navigation libre, **zéro point négatif**. Répondez à ces annonces chronométrées (40 à 55 s) et à l’exercice final sur 4 annonces sans tomber dans les pièges de fin de ligne (**prix ferme**, **draps non fournis**, **animaux refusés**).',
        ),
      ),
      doc(
        {
          look: 'ad',
          title: b('À VENDRE - Ordinateur portable (Toulouse)', 'À VENDRE - Ordinateur portable (Toulouse)'),
          text: 'Ordinateur 14 pouces acheté en 2024, parfait état, sacoche de transport offerte.\nPrix : 420 €, ferme.\nRemise en main propre à Toulouse uniquement (pas d’envoi postal). Paiement en espèces.',
        },
        b('Which buyer can purchase this laptop according to the ad?', 'Quel acheteur peut acquérir cet ordinateur selon l’annonce ?'),
        [
          b('Someone living near Toulouse who pays 420 € in cash in person', 'Une personne de Toulouse qui paie 420 € en espèces sur place'),
          b('A buyer in Lyon who wants the laptop shipped by post', 'Un acheteur de Lyon qui demande un envoi postal'),
          b('Someone offering 350 € because the price is negotiable', 'Une personne proposant 350 € car le prix est négociable'),
          b('Anyone wishing to buy the laptop without the carrying bag for less', 'Quelqu’un qui paie moins cher sans la sacoche'),
        ],
        {
          timer: 40,
          explain: b('"Prix ferme" means non-negotiable; "remise en main propre uniquement" rules out shipping.', '« Prix ferme » signifie non négociable et « remise en main propre uniquement » exclut tout envoi postal.'),
        },
      ),
      doc(
        {
          look: 'ad',
          title: b('Salon des métiers et de l’emploi - Québec', 'Salon des métiers et de l’emploi - Québec'),
          text: 'Jeudi 16 octobre de 9 h à 17 h au Centre des congrès.\nPlus de 60 employeurs présents (santé, informatique, commerce).\nEntrée gratuite sur inscription préalable en ligne.\nConseil : apportez au moins 5 exemplaires imprimés de votre CV.',
        },
        b('What must visitors do in order to enter this job fair free of charge?', 'Que doivent faire les visiteurs pour entrer gratuitement à ce salon ?'),
        [
          b('Register online beforehand', 'S’inscrire en ligne à l’avance'),
          b('Show up at the door without registering', 'Se présenter directement sans inscription'),
          b('Work in health or IT already', 'Travailler déjà dans la santé ou l’informatique'),
          b('Email five CV copies to the congress centre', 'Envoyer cinq CV par courriel au centre des congrès'),
        ],
        {
          timer: 40,
          explain: b('"Entrée gratuite sur inscription préalable en ligne" makes online pre-registration the condition.', '« Sur inscription préalable en ligne » précise que l’inscription avant de venir est nécessaire.'),
        },
      ),
      doc(
        {
          look: 'ad',
          title: b('Emploi saisonnier - Café du Lac (Annecy)', 'Emploi saisonnier - Café du Lac (Annecy)'),
          text: 'Serveur / Serveuse pour juillet et août.\nExpérience non exigée : formation assurée sur place la première semaine.\nLogement partagé possible sur demande.\nTravail les samedis, dimanches et jours fériés inclus.',
        },
        b('Which statement is true about this summer job in Annecy?', 'Quelle information est vraie concernant cet emploi d’été à Annecy ?'),
        [
          b('Beginners are trained on site, and staff work weekends and public holidays.', 'Les débutants sont formés sur place et travaillent les week-ends et jours fériés.'),
          b('Candidates must have two years of restaurant experience.', 'Deux ans d’expérience en restauration sont obligatoires.'),
          b('The café is closed on Sundays and public holidays.', 'Le café est fermé le dimanche et les jours fériés.'),
          b('Private individual apartments are guaranteed for all staff.', 'Un appartement individuel est garanti pour chaque employé.'),
        ],
        {
          timer: 45,
          explain: b('No prior experience is needed ("formation assurée"), and weekend + public holiday shifts are part of the job.', 'L’expérience n’est pas exigée grâce à la formation sur place, et le travail inclut week-ends et jours fériés.'),
        },
      ),
      doc(
        {
          look: 'ad',
          title: b('Atelier cuisine végétarienne - Montréal', 'Atelier cuisine végétarienne - Montréal'),
          text: 'Tous les jeudis soirs de 19 h à 21 h.\nTarif : 35 $ par séance, tous les ingrédients bio fournis.\nGroupe limité à 10 personnes. Réservation obligatoire au moins 48 heures à l’avance.',
        },
        b('Marc wants to attend this Thursday’s 7 p.m. cooking class. When is the latest he can book?', 'Marc veut participer au cours de ce jeudi à 19 h. Au plus tard, quand doit-il réserver ?'),
        [
          b('Tuesday at 7:00 p.m.', 'Mardi à 19 h.'),
          b('Thursday morning at 9:00 a.m.', 'Jeudi matin à 9 h.'),
          b('Right before class if there is space', 'Juste avant le cours s’il reste une place.'),
          b('No booking is needed if he brings his own ingredients.', 'Aucune réservation n’est utile s’il apporte ses ingrédients.'),
        ],
        {
          timer: 45,
          explain: b('48 hours before Thursday 19:00 is Tuesday 19:00!', '48 heures avant jeudi 19 h correspond au mardi 19 h.'),
        },
      ),
      doc(
        {
          look: 'ad',
          title: b('Chalet à louer - Laurentides', 'Chalet à louer - Laurentides'),
          text: 'Chalet 2 chambres au bord du lac, foyer au bois et quai privé.\nLibre du 5 au 12 juillet : 1 200 $ pour la semaine.\nCuisine équipée, mais draps et serviettes non fournis.',
        },
        b('What must renters pack when staying at this chalet?', 'Que doivent emporter les locataires pour séjourner dans ce chalet ?'),
        [
          b('Their own bed sheets and towels', 'Leurs propres draps et serviettes'),
          b('All pots, pans, and kitchen appliances', 'Tout l’équipement de cuisine'),
          b('A private wooden dock', 'Un quai privé'),
          b('Rent is 1 200 $ per night', 'Ils paient 1 200 $ par nuit'),
        ],
        {
          timer: 45,
          explain: b('"Draps et serviettes non fournis" means guests bring their own sheets and towels; kitchen equipment is provided.', 'La cuisine est équipée, mais draps et serviettes ne sont pas fournis.'),
        },
      ),
      doc(
        {
          look: 'ad',
          title: b('Collecte de sang - Hôtel de ville de Lévis', 'Collecte de sang - Hôtel de ville de Lévis'),
          text: 'Mardi 4 novembre de 10 h à 16 h, salle du Conseil.\nConditions pour donner : avoir 18 ans ou plus, peser au moins 50 kg et présenter une pièce d’identité officielle.\nCollation et jus offerts après le don.',
        },
        b('Who is eligible to donate blood on Tuesday?', 'Qui remplit toutes les conditions pour donner son sang mardi ?'),
        [
          b('A 22-year-old weighing 60 kg who brings a passport', 'Une personne de 22 ans pesant 60 kg qui apporte son passeport'),
          b('A 17-year-old weighing 58 kg with a student card', 'Un jeune de 17 ans pesant 58 kg avec sa carte étudiante'),
          b('A 30-year-old weighing 46 kg with a driving licence', 'Un adulte de 30 ans pesant 46 kg avec son permis'),
          b('A 25-year-old weighing 65 kg who arrives at 5:30 p.m.', 'Un adulte de 25 ans pesant 65 kg qui arrive à 17 h 30'),
        ],
        {
          timer: 40,
          explain: b('Must be 18+, at least 50 kg, bring official ID, and come between 10 a.m. and 4 p.m.', 'Il faut avoir 18 ans ou plus, peser au moins 50 kg, avoir une pièce d’identité et venir entre 10 h et 16 h.'),
        },
      ),
      gap(
        P.completeText,
        'Le prix de ce vélo est ___ . Pour l’emploi d’été, la formation est ___ sur place, les repas sont ___ , et la réservation reste ___ 48 h avant.',
        [['ferme'], ['assurée'], ['inclus'], ['obligatoire']],
        {
          choices: [
            ['ferme', 'vide', 'fourni'],
            ['assurée', 'ferme', 'interdite'],
            ['inclus', 'fermés', 'refusés'],
            ['obligatoire', 'gratuite', 'saisonnière'],
          ],
          explain: b('Prix ferme (fixed), formation assurée (training provided), repas inclus (meals included), réservation obligatoire.', 'Prix ferme, formation assurée, repas inclus, réservation obligatoire.'),
        },
      ),
      ord(
        P.order,
        'Les draps ne sont pas fournis dans ce chalet.',
        {
          tr: b('Sheets are not provided in this cottage.', 'Les draps ne sont pas fournis dans ce chalet.'),
          extra: ['toujours'],
          explain: b('Les draps ne sont pas fournis + dans ce chalet.', 'Négation passive : ne + sont + pas + participe passé accordé (fournis).'),
        },
      ),
      conj(
        'louer',
        b('Present tense (renting a flat or cottage)', 'Présent (louer un logement ou du matériel)'),
        [
          ['je', 'loue'],
          ['tu', 'loues'],
          ['il / elle', 'loue'],
          ['nous', 'louons'],
          ['vous', 'louez'],
          ['ils / elles', 'louent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: je loue, nous louons, ils louent.', 'Verbe régulier en -er très courant dans les annonces immobilières : je loue, nous louons.'),
        },
      ),
      doc(
        {
          look: 'ad',
          title: b('Capstone: 4 logements à Montréal - Quel choix pour Samira ?', 'Synthèse : 4 logements à Montréal - Quel choix pour Samira ?'),
          text: 'Profil : Samira veut un logement MEUBLÉ à 1 000 $/mois maximum, proche du métro, qui accepte son petit chien.\n\nA. 3 ½ non meublé, métro Jarry à 2 min, 950 $/mois, chiens acceptés.\nB. 2 ½ meublé, métro Snowdon à 4 min, 990 $/mois tout compris, petits animaux bienvenus.\nC. 3 ½ meublé, métro Laurier à 3 min, 960 $/mois, chats acceptés uniquement (pas de chiens).\nD. 2 ½ meublé, quartier sans métro (bus 25 min), 890 $/mois, animaux acceptés.',
        },
        b('Capstone decision: Which single apartment satisfies ALL four of Samira’s requirements?', 'Synthèse : quel seul logement respecte TOUS les critères de Samira ?'),
        [
          b('Apartment B', 'Le logement B'),
          b('Apartment A', 'Le logement A'),
          b('Apartment C', 'Le logement C'),
          b('Apartment D', 'Le logement D'),
        ],
        {
          timer: 55,
          explain: b('A is unfurnished; C accepts cats only (no dogs); D has no metro nearby. Only B is furnished, <= 1 000 $, 4 min from metro Snowdon, and welcomes small pets!', 'A est non meublé ; C refuse les chiens ; D est loin du métro. Seul B réunit meublé, <= 1 000 $, proche métro et petits animaux acceptés.'),
        },
      ),
    ],
    [
      b('"Prix ferme" means non-negotiable; "remise en main propre" means no shipping.', '« Prix ferme » signifie non négociable ; « remise en main propre » exclut l’envoi postal.'),
      b('Count backward carefully for advance bookings ("48 h avant jeudi 19 h = mardi 19 h").', 'Calculez précisément les délais à rebours (« 48 h avant jeudi 19 h = mardi 19 h »).'),
      b('In 4-ad matrices, eliminate each distractor on its single failing criterion (meublé? animaux? métro? budget?).', 'Dans les choix entre 4 annonces, éliminez chaque intrus sur son critère bloquant (meublé, animaux, métro, prix).'),
      b('Watch "non fournis" (bring your own) vs "inclus / assurée" (provided for you).', 'Vérifiez « non fournis » (à apporter) face à « inclus / assurée » (fourni sur place).'),
    ],
    [
      ['un prix ferme', b('a fixed / non-negotiable price', 'prix qu’on ne peut pas baisser')],
      ['en main propre', b('handed over in person', 'remis directement sans poste')],
      ['saisonnier', b('seasonal (e.g. summer only)', 'pour une saison précise')],
      ['fourni / non fourni', b('supplied / not supplied', 'compris ou à apporter soi-même')],
      ['un exemplaire', b('a copy (of a document/CV)', 'une copie imprimée')],
    ],
  ),
];

export default lessons;
