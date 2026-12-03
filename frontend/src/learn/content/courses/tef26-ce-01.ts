import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'The modernized TEF Reading test (Compréhension écrite: 40 questions in 60 minutes, free navigation, zero penalty for wrong answers) opens with A1 real-world documents: pool rules, transit alerts, clinic schedules, museum fees, and building notices. This course trains you to read signs, timetables, exceptions, and prices across Canada and France in under 45 seconds per item.',
    'L’épreuve modernisée de compréhension écrite du TEF (40 questions en 60 minutes, navigation libre, zéro point négatif) commence par des documents concrets de niveau A1 : règlements de piscine, avis de transport, horaires de clinique, tarifs et notes d’immeuble. Ce cours vous entraîne à repérer règles, exceptions et tarifs au Canada et en France en moins de 45 secondes.',
  ),
  outcomes: [
    b('Distinguish obligation, prohibition, and free access on public signs in seconds', 'Distinguer en quelques secondes obligation, interdiction et accès libre sur les panneaux publics'),
    b('Decode 24-hour schedules, lunch closures, and holiday exceptions without traps', 'Décoder horaires sur 24 heures, fermetures de midi et exceptions des jours fériés sans piège'),
    b('Navigate STM, SNCF, building maintenance, and cafeteria notices quickly', 'Comprendre vite avis de la STM, de la SNCF, notes d’immeuble et menus de cafétéria'),
    b('Check age thresholds, Canadian vs French taxes, and mandatory documents on price lists', 'Vérifier tranches d’âge, taxes canadiennes ou françaises et justificatifs sur les grilles tarifaires'),
  ],
};

const DOC_POOL: Doc = {
  look: 'notice',
  title: b('Piscine municipale Saint-Henri - Règlement', 'Piscine municipale Saint-Henri - Règlement'),
  text: 'BASSIN OUVERT AU PUBLIC\n• Port du bonnet de bain obligatoire\n• Douche savonnée exigée avant d’entrer dans l’eau\n• Interdit de courir ou de plonger autour du petit bassin\n• Enfants de moins de 8 ans obligatoirement accompagnés d’un adulte dans l’eau',
};

const DOC_TRAVAUX_LYON: Doc = {
  look: 'notice',
  title: b('Mairie de Lyon - Avis de travaux', 'Mairie de Lyon - Avis de travaux'),
  text: 'ACCÈS INTERDIT AU PUBLIC\nEn raison de la réfection du trottoir rue Mercière, le passage est fermé aux piétons et aux vélos du 5 au 14 mai inclus.\nMerci d’emprunter la déviation balisée par la rue Centrale.\nLes commerces restent ouverts aux horaires habituels.',
};

const DOC_BIBLIO_QC: Doc = {
  look: 'notice',
  title: b('Bibliothèque de Québec - Horaires', 'Bibliothèque de Québec - Horaires'),
  text: 'Lundi au jeudi | 10 h 00 - 20 h 00\nVendredi | 10 h 00 - 18 h 00\nSamedi et dimanche | 12 h 00 - 17 h 00\n\nFermé les jours fériés.\nBoîte de retour extérieure accessible 24 h / 24, 7 j / 7.',
};

const DOC_CLINIQUE_OTTAWA: Doc = {
  look: 'notice',
  title: b('Clinique médicale Rideau (Ottawa)', 'Clinique médicale Rideau (Ottawa)'),
  text: 'CONSULTATIONS SANS RENDEZ-VOUS\nLundi au vendredi | 8 h 30 - 19 h 30 (fermé de 12 h à 13 h)\nSamedi | 9 h 00 - 13 h 00\nDimanche | Fermé\n\nCarte d’assurance santé exigée à l’accueil.',
};

const DOC_STM: Doc = {
  look: 'notice',
  title: b('STM Montréal - Info réseau', 'STM Montréal - Info réseau'),
  text: 'AVIS AUX USAGERS - LIGNE VERTE\nCe dimanche, en raison d’une inspection des voies, le métro est interrompu entre les stations Berri-UQAM et Lionel-Groulx de 6 h à 11 h.\nDes autobus navettes gratuits circulent toutes les 5 minutes devant chaque station fermée.',
};

const DOC_COPRO: Doc = {
  look: 'notice',
  title: b('Résidence Les Érables - Avis aux locataires', 'Résidence Les Érables - Avis aux locataires'),
  text: 'COUPURE D’EAU CHAUDE\nUne réparation sur la chaudière entraînera une coupure d’eau chaude mardi 18 mars de 9 h à 12 h.\nL’eau froide restera disponible dans tous les logements.\nMerci de votre compréhension. Le concierge.',
};

const DOC_CAFET: Doc = {
  look: 'menu',
  title: b('Cafétéria du Cégep - Formules du midi', 'Cafétéria du Cégep - Formules du midi'),
  text: 'Plat chaud du jour | 9,50 $\nSoupe + demi-sandwich | 8,00 $\nSalade composée | 7,75 $\nSupplément fromage ou avocat | 1,50 $\n\nCafé ou jus inclus avant 13 h uniquement. Taxes en sus.',
};

const DOC_MUSEE: Doc = {
  look: 'notice',
  title: b('Musée de la Civilisation - Tarifs', 'Musée de la Civilisation - Tarifs'),
  text: 'Adultes (18 ans et plus) | 24,00 $\nÉtudiants (avec carte valide) | 16,00 $\nEnfants de moins de 12 ans | Gratuit\n\nPremier dimanche du mois : entrée libre pour tous les résidents du Québec sur présentation d’une preuve de résidence.',
};

const DOC_LABEL_LAIT: Doc = {
  look: 'label',
  title: b('Crèmerie du Val - Étiquette produit', 'Crèmerie du Val - Étiquette produit'),
  text: 'Fromage frais fermier - 250 g\nÀ conserver au réfrigérateur entre 2 °C et 4 °C.\nNe jamais congeler après ouverture.\nÀ consommer de préférence avant le : 18/06/2026.',
};

const DOC_PARKING_GATINEAU: Doc = {
  look: 'notice',
  title: b('Ville de Gatineau - Stationnement Centre', 'Ville de Gatineau - Stationnement Centre'),
  text: 'Tarif de jour (lundi au vendredi, 8 h - 18 h) : 3,00 $ / heure.\nGratuit tous les soirs après 18 h ainsi que la fin de semaine.\nStationnement strictement interdit aux camions et remorques.',
};

const C = 'tef26-ce-01';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-01-l1-signs-prohibitions', 'tef26-ce-01-l1-panneaux-interdictions'],
    b('Public signs: rules, bans & access', 'Panneaux publics : règles et interdictions'),
    b('Identify obligation, prohibition, and free access immediately on opening TEF A1 reading items.', 'Repérer immédiatement obligation, interdiction et accès libre dans les premières questions A1 du TEF.'),
    [
      b('Know the 2026 TEF Reading format (40 questions, 60 min, zero penalty)', 'Connaître le format du TEF CE 2026 (40 questions, 60 min, sans point négatif)'),
      b('Distinguish mandatory rules (obligatoire) from bans (interdit de)', 'Distinguer les obligations (obligatoire) des interdictions (interdit de)'),
      b('Read municipal pool and street-work notices without misreading exceptions', 'Lire règlements de piscine et avis de travaux sans erreur sur les exceptions'),
    ],
    12,
    [
      exam(
        b('TEF Reading 2026: format and A1 strategy', 'TEF CE 2026 : format et stratégie A1'),
        b(
          'In the modernized **TEF Compréhension écrite**, you answer **40 multiple-choice questions in 60 minutes**. You can move freely back and forth, and there is **zero negative marking**, so never leave an answer blank. The opening A1 items show everyday signs and notices: **read the question first**, spot **obligatoire / interdit / réservé**, then verify the exact match.',
          'Dans le **TEF Compréhension écrite** modernisé, vous répondez à **40 QCM en 60 minutes**. La navigation est libre et il n’y a **aucun point négatif** : ne laissez jamais une case vide. Les premières questions A1 portent sur des panneaux et avis simples : **lisez d’abord la question**, repérez **obligatoire / interdit / réservé**, puis vérifiez l’indice exact.',
        ),
      ),
      card(
        b('Three modes on every public sign', 'Les trois modes d’un panneau public'),
        b(
          'Most A1 signs test whether an action is **required**, **forbidden**, or **open**:\n• **Obligation**: *port du... obligatoire*, *exigé*, *doit être...*\n• **Prohibition**: *interdit de + infinitif*, *défense de*, *accès interdit*, *ne pas...*\n• **Permission / Access**: *entrée libre*, *ouvert à tous*, *accessible aux...*',
          'La plupart des panneaux A1 testent si une action est **obligatoire**, **interdite** ou **autorisée** :\n• **Obligation** : *port du... obligatoire*, *exigé*, *doit être...*\n• **Interdiction** : *interdit de + infinitif*, *défense de*, *accès interdit*, *ne pas...*\n• **Autorisation / Accès** : *entrée libre*, *ouvert à tous*, *accessible aux...*',
        ),
        {
          ex: [
            ['Port du casque obligatoire sur le chantier.', b('Helmet required on site.', 'Le casque est exigé sur le chantier.')],
            ['Entrée libre pour toute la famille.', b('Free admission for the whole family.', 'Entrée gratuite ouverte à tous.')],
            ['Accès réservé au personnel autorisé.', b('Access restricted to authorized staff.', 'Le public ne peut pas entrer.')],
          ],
        },
      ),
      flash(
        b('Essential A1 public sign vocabulary', 'Vocabulaire clé des panneaux A1'),
        [
          ['entrée libre', b('free / open admission', 'accès gratuit et ouvert à tous')],
          ['interdit de stationner', b('no parking', 'défense de garer un véhicule')],
          ['port du bonnet obligatoire', b('swimming cap required', 'il faut porter un bonnet')],
          ['accès réservé au personnel', b('staff only', 'interdit aux clients ou visiteurs')],
          ['fermé pour travaux', b('closed for repairs / roadwork', 'fermé pendant un chantier')],
          ['sortie de secours', b('emergency exit', 'issue à utiliser en cas de danger')],
        ],
      ),
      doc(
        DOC_POOL,
        b('According to the pool rules, which statement is true?', 'Selon le règlement de la piscine, quelle affirmation est vraie ?'),
        [
          b('Children under 8 must have an adult with them in the water.', 'Les enfants de moins de 8 ans doivent être avec un adulte dans l’eau.'),
          b('Swimmers are allowed to dive into the small pool.', 'Il est permis de plonger dans le petit bassin.'),
          b('Wearing a swimming cap is optional for short hair.', 'Le bonnet de bain est facultatif pour les cheveux courts.'),
          b('You should take a shower only after swimming.', 'Il faut prendre une douche uniquement après la baignade.'),
        ],
        {
          explain: b('The fourth bullet requires an adult in the water for children under 8; running, diving, no cap, and skipping the pre-swim shower are all ruled out.', 'Le dernier point impose un adulte dans l’eau pour les moins de 8 ans ; plonger et courir sont interdits, bonnet et douche avant le bain sont obligatoires.'),
        },
      ),
      doc(
        DOC_TRAVAUX_LYON,
        b('During the street work in Lyon, what stays open as usual?', 'Pendant les travaux à Lyon, qu’est-ce qui reste ouvert normalement ?'),
        [
          b('The shops along the street', 'Les commerces de la rue'),
          b('Bicycle access on Rue Mercière', 'La circulation des vélos rue Mercière'),
          b('The sidewalk in front of the work zone', 'Le trottoir de la rue Mercière'),
          b('Traffic on May 15 only', 'La circulation le 15 mai seulement'),
        ],
        {
          explain: b('The final line states: "Les commerces restent ouverts aux horaires habituels." Pedestrians and cyclists must take the detour through May 14.', 'La dernière phrase précise que les commerces restent ouverts aux horaires habituels ; piétons et vélos suivent la déviation jusqu’au 14 mai inclus.'),
        },
      ),
      sort(
        b('Sort each sign line into Obligation, Prohibition, or Open access.', 'Classez chaque panneau dans Obligation, Interdiction ou Accès / Info.'),
        [b('Obligation', 'Obligation'), b('Prohibition', 'Interdiction'), b('Open access / Info', 'Accès / Info')],
        [
          ['Port du masque obligatoire', 0],
          ['Défense d’entrer avec un chien', 1],
          ['Entrée libre de 9 h à 18 h', 2],
          ['Douche exigée avant le bain', 0],
          ['Interdit de filmer dans la salle', 1],
          ['Les commerces restent ouverts', 2],
        ],
      ),
      pairs(
        P.match,
        [
          ['sortie de secours', b('emergency exit', 'porte réservée aux évacuations')],
          ['hors service', b('out of order', 'appareil qui ne fonctionne pas')],
          ['accès réservé', b('restricted access', 'ouvert à un groupe précis')],
          ['sur présentation de', b('upon showing (a card/ID)', 'en montrant un document')],
          ['la déviation', b('detour / diversion', 'itinéraire temporaire conseillé')],
        ],
      ),
      gap(
        P.completeText,
        'Dans cette bibliothèque, le silence est ___ . Il est ___ de téléphoner, et l’accès aux archives est ___ aux chercheurs.',
        [['obligatoire'], ['interdit'], ['réservé']],
        {
          choices: [
            ['obligatoire', 'gratuit', 'ouvert'],
            ['interdit', 'permis', 'inclus'],
            ['réservé', 'ouvert', 'offert'],
          ],
          explain: b('Silence is mandatory (obligatoire), phoning is forbidden (interdit), and archives are restricted (réservé) to researchers.', 'Le silence est obligatoire, téléphoner est interdit et les archives sont un accès réservé.'),
        },
      ),
      ord(
        P.order,
        'Il est interdit de manger dans la salle de lecture.',
        {
          tr: b('Eating in the reading room is forbidden.', 'Il est interdit de manger dans la salle de lecture.'),
          extra: ['gratuit'],
          explain: b('Standard impersonal rule structure: Il est interdit de + infinitive + place.', 'Structure impersonnelle classique des panneaux : Il est interdit de + infinitif + lieu.'),
        },
      ),
      mc(
        P.read,
        [
          b('Walk through the underground passage to reach the train.', 'Passer par le passage souterrain pour rejoindre le train.'),
          b('Wait outside the station until tomorrow.', 'Attendre devant la gare jusqu’au lendemain.'),
          b('Cross the railway tracks directly.', 'Traverser directement les voies ferrées.'),
          b('Take a taxi because all trains are cancelled.', 'Prendre un taxi car tous les trains sont annulés.'),
        ],
        {
          fr: 'Panneau à la gare SNCF : « Quai B en travaux. Empruntez le passage souterrain pour accéder aux voies 3 et 4. » Que doivent faire les voyageurs ?',
          explain: b('"Emprunter le passage souterrain" means to use the underground pedestrian tunnel.', '« Emprunter » signifie ici « utiliser / passer par » le passage souterrain.'),
        },
      ),
      conj(
        'devoir',
        b('Present tense (rules on signs)', 'Présent (règles et obligations)'),
        [
          ['je', 'dois'],
          ['tu', 'dois'],
          ['il / elle', 'doit'],
          ['nous', 'devons'],
          ['vous', 'devez'],
          ['ils / elles', 'doivent'],
        ],
        {
          given: [0, 3],
          explain: b('Devoir expresses obligation on notices: "Les visiteurs doivent présenter une pièce d’identité."', 'Devoir sert souvent dans les règlements : « Vous devez / Les visiteurs doivent… »'),
        },
      ),
    ],
    [
      b('TEF Reading 2026: 40 questions in 60 min, free navigation, zero penalty for wrong answers.', 'TEF CE 2026 : 40 questions en 60 min, navigation libre et zéro point négatif.'),
      b('Spot obligation (obligatoire, exigé, doit), prohibition (interdit, défense de), and open access (entrée libre).', 'Repérez obligation (obligatoire, exigé), interdiction (interdit, défense de) et accès libre (entrée libre).'),
      b('Read the final line of work notices: exceptions like "les commerces restent ouverts" often hold the answer.', 'Lisez la dernière ligne des avis de travaux : une précision comme « les commerces restent ouverts » donne souvent la réponse.'),
      b('In French, "emprunter" on a sign means to take or use (a passage, a detour).', 'Sur un panneau, « emprunter » signifie utiliser ou suivre (un passage, une déviation).'),
    ],
    [
      ['un avis de travaux', b('a roadwork / repair notice', 'affiche annonçant un chantier')],
      ['une déviation', b('a detour', 'trajet temporaire pendant des travaux')],
      ['emprunter (un passage)', b('to take / use (a path)', 'passer par un chemin indiqué')],
      ['inclus (le 14 mai inclus)', b('inclusive (up to and including May 14)', 'ce jour compte aussi')],
      ['exigé', b('required / mandatory', 'obligatoire pour entrer ou s’inscrire')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-01-l2-schedules-exceptions', 'tef26-ce-01-l2-horaires-et-exceptions'],
    b('Schedules, hours & the "sauf" trap', 'Horaires, pauses et piège du « sauf »'),
    b('Read 24-hour French timetables accurately and never miss lunch breaks or holiday closures.', 'Lire sans erreur les horaires sur 24 heures et repérer pauses de midi et fermetures les jours fériés.'),
    [
      b('Convert 24-hour times with "h" (14 h 30, 19 h 00) fluently', 'Lire couramment les horaires sur 24 heures (14 h 30, 19 h 00)'),
      b('Spot lunch closures, weekend shifts, and "sauf" exceptions', 'Repérer coupures de midi, horaires du week-end et exceptions avec « sauf »'),
      b('Recognise continuous 24/7 services like drop boxes and ticket machines', 'Reconnaître les services permanents 24 h / 24 (boîte de retour, automates)'),
    ],
    12,
    [
      trap(
        b('The lunch-break and "sauf" exception trap', 'Le piège de la pause midi et du « sauf »'),
        b(
          'On TEF timetables, a clinic or town hall often looks open "Monday to Friday 8:30 to 19:30" until you check the parenthesis: **(fermé de 12 h à 13 h)**! Also watch **sauf le mercredi** (except Wednesday), **les jours fériés** (public holidays), and **24 h / 24** services that stay available even when the desk is shut.',
          'Dans les horaires du TEF, un bureau semble ouvert « du lundi au vendredi de 8 h 30 à 19 h 30 » jusqu’à la parenthèse : **(fermé de 12 h à 13 h)** ! Surveillez aussi **sauf le mercredi**, **les jours fériés** et les services **24 h / 24** accessibles même quand l’accueil est fermé.',
        ),
      ),
      card(
        b('Reading French schedules and dates', 'Lire horaires et expressions de temps'),
        b(
          'French schedules use the **24-hour clock** with **h** between hours and minutes (**17 h 30** = 5:30 PM), and dates write **day / month / year** (**04/07/2026** = July 4, not April 7!).',
          'En français, l’horaire utilise le **format 24 heures** avec **h** (**17 h 30**), et la date s’écrit **jour / mois / année** (**04/07/2026** = 4 juillet !).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens précis')],
            rows: [
              ['du lundi au vendredi', b('Monday through Friday', 'tous les jours ouvrés, lundi et vendredi compris')],
              ['en continu / sans interruption', b('open straight through lunch', 'sans fermeture à midi')],
              ['sauf les jours fériés', b('except on public holidays', 'fermé les fêtes légales')],
              ['à compter du / à partir du', b('starting from (that date)', 'dès cette date précise')],
            ],
          },
        },
      ),
      flash(
        b('Schedule & exception vocabulary', 'Vocabulaire des horaires et exceptions'),
        [
          ['sauf', b('except / unless', 'à l’exception de')],
          ['un jour férié', b('a public / bank holiday', 'fête officielle où les bureaux ferment')],
          ['en continu', b('non-stop / open through lunch', 'ouvert sans pause à midi')],
          ['sur rendez-vous', b('by appointment only', 'il faut réserver avant de venir')],
          ['la veille', b('the day before', 'le jour juste avant une date')],
          ['24 h / 24', b('open 24 hours a day', 'accessible jour et nuit')],
        ],
      ),
      doc(
        DOC_BIBLIO_QC,
        b('It is 7:00 p.m. on Friday. The library desk is closed. How can you return a book?', 'Il est 19 h le vendredi. Le comptoir est fermé. Comment rendre un livre ?'),
        [
          b('Put it in the outdoor return box, which stays open 24/7.', 'Le déposer dans la boîte de retour extérieure, ouverte 24 h / 24.'),
          b('Wait until Monday morning because the box locks at 6 p.m.', 'Attendre lundi matin car la boîte ferme à 18 h.'),
          b('Come back on Friday night at 8 p.m. when the desk reopens.', 'Revenir vendredi à 20 h à la réouverture du comptoir.'),
          b('Leave it inside the library reading room.', 'Le laisser dans la salle de lecture.'),
        ],
        {
          explain: b('On Friday the library closes at 18:00 (6 p.m.), so at 7 p.m. the desk is shut, yet the outdoor drop box stays open 24/7.', 'Le vendredi la bibliothèque ferme à 18 h, mais la boîte de retour extérieure reste accessible 24 h / 24.'),
        },
      ),
      doc(
        DOC_CLINIQUE_OTTAWA,
        b('When can a patient visit this walk-in clinic without an appointment?', 'Quand un patient peut-il consulter à cette clinique sans rendez-vous ?'),
        [
          b('Saturday morning at 10:30 a.m.', 'Le samedi matin à 10 h 30.'),
          b('Tuesday at 12:30 p.m.', 'Le mardi à 12 h 30.'),
          b('Sunday at 11:00 a.m.', 'Le dimanche à 11 h 00.'),
          b('Friday evening at 8:00 p.m.', 'Le vendredi soir à 20 h 00.'),
        ],
        {
          explain: b('Saturday hours are 9:00-13:00 (10:30 fits!). Tuesday 12:30 falls in the 12:00-13:00 lunch closure; Sunday is closed; Friday closes at 19:30.', 'Samedi c’est ouvert de 9 h à 13 h. Mardi à 12 h 30 c’est la pause midi (12 h - 13 h), dimanche est fermé et vendredi ferme à 19 h 30.'),
        },
      ),
      mc(
        P.read,
        [
          b('1:30 a.m.', '1 h 30 du matin.'),
          b('12:30 a.m.', '0 h 30 du matin.'),
          b('11:30 p.m.', '23 h 30.'),
          b('Service runs all night on Fridays.', 'Le métro circule toute la nuit le vendredi.'),
        ],
        {
          fr: 'Avis du métro : « Dernier départ du centre-ville : 0 h 30 du dimanche au jeudi ; 1 h 30 le vendredi et le samedi. » À quelle heure part le dernier métro samedi soir ?',
          explain: b('Saturday night follows the Friday & Saturday schedule: 1 h 30 (1:30 a.m.).', 'Le vendredi et le samedi, le dernier départ est à 1 h 30.'),
        },
      ),
      gap(
        P.completeText,
        'La mairie accueille le public tous les matins, ___ le mercredi. Elle est également ___ les jours fériés. L’après-midi, le service passe ___ uniquement.',
        [['sauf'], ['fermée'], ['sur rendez-vous']],
        {
          choices: [
            ['sauf', 'sans', 'avec'],
            ['fermée', 'ouverte', 'gratuite'],
            ['sur rendez-vous', 'en continu', 'tous les jours'],
          ],
          explain: b('Open every morning except (sauf) Wednesday, closed (fermée) on public holidays, by appointment (sur rendez-vous) in the afternoon.', 'Ouverte sauf le mercredi, fermée les jours fériés, sur rendez-vous l’après-midi.'),
        },
      ),
      sort(
        b('Sort each schedule note into Open / Available or Closed / Restricted.', 'Classez chaque mention : Ouvert / Accessible ou Fermé / Limité.'),
        [b('Open / Available', 'Ouvert / Accessible'), b('Closed / Restricted', 'Fermé / Limité')],
        [
          ['Ouvert en continu de 9 h à 18 h', 0],
          ['Fermé entre 12 h et 14 h', 1],
          ['Automates accessibles 24 h / 24', 0],
          ['Sauf le mardi matin', 1],
          ['Consultations sans rendez-vous', 0],
          ['Fermé les jours fériés', 1],
        ],
      ),
      ord(
        P.order,
        'La mairie est ouverte tous les matins sauf le mercredi.',
        {
          tr: b('The town hall is open every morning except Wednesday.', 'La mairie est ouverte tous les matins sauf le mercredi.'),
          extra: ['toujours'],
          explain: b('La mairie est ouverte + tous les matins + sauf le mercredi.', 'Placez le groupe de temps « tous les matins », puis l’exception introduite par « sauf ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['en semaine', b('on weekdays', 'du lundi au vendredi')],
          ['la fin de semaine', b('the weekend (Canada)', 'le samedi et le dimanche')],
          ['un jour férié', b('public holiday', 'jour chômé officiel')],
          ['sans interruption', b('without a lunch break', 'ouvert toute la journée sans pause')],
          ['la fermeture annuelle', b('annual holiday closure', 'fermeture quelques semaines par an')],
        ],
      ),
      tip(
        b('Exam habit: underline time-limit words first', 'Réflexe examen : repérez d’abord les mots de limite'),
        b(
          'Before reading the four options, scan the notice for **sauf**, **uniquement**, **à partir du**, **fermé de... à...**, and **jusqu’au**. Nine times out of ten, the right answer checks whether you noticed one of those five markers.',
          'Avant de lire les quatre options, repérez dans le texte **sauf**, **uniquement**, **à partir du**, **fermé de... à...** et **jusqu’au**. Neuf fois sur dix, la question vérifie l’un de ces cinq marqueurs.',
        ),
      ),
    ],
    [
      b('French timetables use the 24-hour clock (19 h 30) and day/month/year dates (18/06/2026).', 'Les horaires français utilisent le format 24 h (19 h 30) et l’ordre jour/mois/année (18/06/2026).'),
      b('Always check parentheses for lunch breaks: "(fermé de 12 h à 13 h)".', 'Vérifiez toujours les parenthèses : « (fermé de 12 h à 13 h) ».'),
      b('"En continu" means open through lunch; "sur rendez-vous" requires booking ahead.', '« En continu » signifie sans pause midi ; « sur rendez-vous » oblige à réserver.'),
      b('Watch "sauf" (except) and "les jours fériés" (public holidays), frequent TEF distractors.', 'Attention à « sauf » et « les jours fériés », pièges fréquents au TEF.'),
    ],
    [
      ['un horaire', b('a schedule / opening hours', 'heures d’ouverture et de fermeture')],
      ['un jour férié', b('a public holiday', 'jour de fête officielle')],
      ['en continu', b('non-stop through midday', 'sans fermeture à l’heure du déjeuner')],
      ['sauf', b('except', 'hormis, à l’exception de')],
      ['sans rendez-vous', b('walk-in (no booking needed)', 'sans réservation préalable')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-01-l3-transit-everyday-notices', 'tef26-ce-01-l3-transports-et-avis-immeuble'],
    b('Transit alerts, building notices & cafés', 'Avis de transport, d’immeuble et menus'),
    b('Practise timed reading on STM transit alerts, apartment maintenance notices, and cafeteria menus.', 'S’entraîner en temps limité sur des avis STM, notes d’immeuble et formules de cafétéria.'),
    [
      b('Extract exact routes, times, and replacement shuttles from transit alerts', 'Repérer stations touchées, horaires et navettes dans les avis de transport'),
      b('Identify what works and what is shut off in building maintenance notices', 'Distinguer ce qui reste utilisable de ce qui est coupé dans un avis d’immeuble'),
      b('Read two-column café menus and verify included items and tax rules', 'Lire un menu à deux colonnes et vérifier ce qui est inclus dans le prix'),
    ],
    13,
    [
      exam(
        b('Timed A1 reading simulation (45 s per document)', 'Simulation chronométrée A1 (45 s par document)'),
        b(
          'In the TEF, A1 notices should take **35 to 45 seconds each** so you save time for longer B2/C1 articles later in the 60-minute test. Try the timer on the next three documents!',
          'Au TEF, chaque avis A1 doit prendre **35 à 45 secondes** afin de garder du temps pour les articles longs en fin d’épreuve. Testez votre rythme sur les trois prochains documents !',
        ),
      ),
      doc(
        DOC_STM,
        b('How should passengers travel between Berri-UQAM and Lionel-Groulx on Sunday at 8:30 a.m.?', 'Comment voyager entre Berri-UQAM et Lionel-Groulx ce dimanche à 8 h 30 ?'),
        [
          b('By taking the free replacement shuttle buses outside the closed stations.', 'En prenant les autobus navettes gratuits devant les stations fermées.'),
          b('By riding the green metro line, which runs every 5 minutes.', 'En prenant la ligne verte du métro, qui passe toutes les 5 minutes.'),
          b('By waiting until 11 a.m. when free buses begin running.', 'En attendant 11 h pour le début des navettes gratuites.'),
          b('By buying a special shuttle ticket at the counter.', 'En achetant un billet spécial pour la navette.'),
        ],
        {
          timer: 45,
          explain: b('At 8:30 a.m. (between 6 a.m. and 11 a.m.), the metro is suspended and free shuttle buses run every 5 minutes.', 'À 8 h 30 (entre 6 h et 11 h), le métro est interrompu et remplacé par des navettes d’autobus gratuites toutes les 5 minutes.'),
        },
      ),
      doc(
        DOC_COPRO,
        b('What will still work inside apartments on Tuesday morning from 9 a.m. to 12 p.m.?', 'Qu’est-ce qui fonctionnera encore dans les logements mardi de 9 h à 12 h ?'),
        [
          b('Cold running water', 'L’eau froide'),
          b('Hot water for showers', 'L’eau chaude pour la douche'),
          b('Heating from the repaired boiler', 'La chaudière pendant la réparation'),
          b('Everything will be completely shut off', 'Tout sera entièrement coupé'),
        ],
        {
          timer: 45,
          explain: b('Only hot water is shut off ("coupure d’eau chaude"); "L’eau froide restera disponible dans tous les logements."', 'Seule l’eau chaude est coupée pour réparer la chaudière ; l’eau froide reste disponible.'),
        },
      ),
      doc(
        DOC_CAFET,
        b('A student orders the soup + half-sandwich combo with extra cheese at 12:15 p.m. What is true?', 'Un étudiant commande la formule soupe + demi-sandwich avec supplément fromage à 12 h 15. Qu’est-ce qui est exact ?'),
        [
          b('Coffee or juice is included, and sales taxes will be added to the 9,50 $.', 'Le café ou le jus est compris, et les taxes s’ajouteront aux 9,50 $.'),
          b('The final price with taxes is exactly 8,00 $.', 'Le total final taxes comprises est de 8,00 $.'),
          b('Coffee costs extra before 1 p.m.', 'Le café coûte un supplément avant 13 h.'),
          b('Extra cheese is already free in every combo.', 'Le supplément fromage est déjà offert dans chaque formule.'),
        ],
        {
          timer: 45,
          explain: b('8,00 $ + 1,50 $ = 9,50 $ before taxes ("taxes en sus"). Before 1 p.m. (12:15 p.m.), coffee or juice is included.', '8,00 $ + 1,50 $ = 9,50 $ avant taxes (« taxes en sus »). Avant 13 h, le café ou le jus est compris.'),
        },
      ),
      dlg(
        b('At the STM station counter', 'Au guichet de la station STM'),
        b('You read DOC_STM and check one practical detail with the station agent before Sunday.', 'Vous lisez l’avis de la STM et vérifiez un détail pratique avec l’agent avant dimanche.'),
        [['Vous', 'm'], ['Agent STM', 'f']],
        [
          [0, 'Bonjour madame, j’ai lu l’avis pour dimanche matin. Les navettes partent bien juste devant l’entrée du métro ?', 'Hello madam, I read the notice for Sunday morning. Do the shuttles leave right in front of the metro entrance?'],
          [1, 'Oui, exactement devant chaque station fermée entre 6 h et 11 h, et vous n’avez rien à payer.', 'Yes, right in front of each closed station between 6 a.m. and 11 a.m., and you pay nothing.'],
          [0, {
            options: [
              'Parfait, et à partir de 11 h, le métro reprend normalement sur toute la ligne verte ?',
              'D’accord, donc la ligne verte reste fermée toute la journée ?',
              'Je dois acheter un autre titre pour prendre l’autobus ?',
            ],
            explain: b('The notice said the interruption ends at 11 a.m. and shuttles are free ("gratuits"), so checking resumption at 11 a.m. matches the facts.', 'L’avis annonce une coupure de 6 h à 11 h et des navettes gratuites : confirmer la reprise à 11 h est cohérent.'),
          }],
          [1, 'Tout à fait, dès 11 h les trains circulent de nouveau normalement.', 'Absolutely, starting at 11 a.m. trains run normally again.'],
        ],
      ),
      dict(
        'La piscine ferme exceptionnellement à dix-sept heures ce jeudi.',
        {
          voice: 'f',
          hint: b('Watch "exceptionnellement" and "dix-sept heures".', 'Attention à « exceptionnellement » et « dix-sept heures ».'),
        },
      ),
      gap(
        P.completeText,
        'En raison de ___ urgents dans l’immeuble, une ___ d’électricité aura lieu demain matin, et l’___ sera arrêté pendant deux heures.',
        [['travaux'], ['coupure'], ['ascenseur']],
        {
          choices: [
            ['travaux', 'billets', 'clients'],
            ['coupure', 'formule', 'navette'],
            ['ascenseur', 'autobus', 'commerçant'],
          ],
          explain: b('Urgent work (travaux) causes a power cut (coupure), and the elevator (ascenseur) stops for two hours.', 'Des travaux urgents provoquent une coupure d’électricité qui arrête l’ascenseur.'),
        },
      ),
      sort(
        b('Sort each phrase into Transit alert or Building notice.', 'Classez chaque phrase : Avis de transport ou Avis d’immeuble.'),
        [b('Transit alert', 'Avis de transport'), b('Building notice', 'Avis d’immeuble')],
        [
          ['Navette d’autobus gratuite', 0],
          ['Coupure d’eau chaude', 1],
          ['Interruption entre deux stations', 0],
          ['Ascenseur hors service', 1],
          ['Inspection des voies', 0],
          ['Réparation de la chaudière', 1],
        ],
      ),
      ord(
        P.order,
        'Le métro ne circule pas entre ces deux stations ce matin.',
        {
          tr: b('The metro is not running between these two stations this morning.', 'Le métro ne circule pas entre ces deux stations ce matin.'),
          extra: ['toujours'],
          explain: b('Negative verb wrapper: ne + circule + pas, followed by location and time.', 'Négation simple : Le métro + ne circule pas + lieu + moment.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une coupure d’eau', b('water shut-off', 'arrêt temporaire de l’eau')],
          ['une navette', b('shuttle bus', 'bus de remplacement')],
          ['en panne', b('broken down / out of order', 'qui ne marche plus')],
          ['taxes en sus', b('plus taxes (extra at checkout)', 'taxes à ajouter au prix affiché')],
        ],
      ),
      say(
        'Excusez-moi, la navette gratuite passe-t-elle devant l’entrée principale ?',
        b('Excuse me, does the free shuttle pass in front of the main entrance?', 'Excusez-moi, la navette gratuite passe-t-elle devant l’entrée principale ?'),
        { tip: b('Keep a rising intonation at the end of the yes/no question.', 'Faites monter la voix à la fin de la question.') },
      ),
    ],
    [
      b('Transit notices always specify: affected section, time window, and replacement option (navette gratuite).', 'Les avis de transport indiquent : tronçon touché, créneau horaire et solution de remplacement (navette).'),
      b('In building notices, check what remains available ("l’eau froide restera disponible").', 'Dans un avis d’immeuble, repérez ce qui reste utilisable (« l’eau froide restera disponible »).'),
      b('In Québec, "taxes en sus" means taxes are added to the menu price at the register.', 'Au Québec, « taxes en sus » signifie que les taxes s’ajoutent au prix affiché à la caisse.'),
      b('Read two-column menus ("item | price") quickly, then read the footnote for time limits and inclusions.', 'Lisez vite les deux colonnes d’un menu, puis la note du bas pour les heures et inclusions.'),
    ],
    [
      ['une navette', b('a shuttle bus', 'autobus remplaçant le métro ou le train')],
      ['une coupure (d’eau / de courant)', b('an outage / shut-off', 'interruption temporaire du service')],
      ['le concierge', b('the building caretaker / superintendent', 'responsable de l’entretien d’un immeuble')],
      ['taxes en sus', b('plus tax (Canada)', 'taxes non comprises dans le prix affiché')],
      ['un usager', b('a transit / public service user', 'personne qui utilise un service public')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-01-l4-prices-discounts-conditions', 'tef26-ce-01-l4-tarifs-reductions-conditions'],
    b('Prices, age brackets & safety labels', 'Tarifs, âges et étiquettes pratiques'),
    b('Check age thresholds, proof-of-status conditions, parking rates, and storage labels accurately.', 'Vérifier seuils d’âge, justificatifs de tarif, règles de stationnement et étiquettes de conservation.'),
    [
      b('Distinguish "moins de 12 ans" from "12 ans et plus" on fee tables', 'Distinguer « moins de 12 ans » et « 12 ans et plus » sur une grille de prix'),
      b('Compare Canadian prices (before tax) and French prices (TTC)', 'Comparer l’affichage des prix au Canada (taxes en sus) et en France (TTC)'),
      b('Read food and storage labels quickly without confusing temperature or date limits', 'Lire étiquettes alimentaires et consignes de conservation sans confondre dates ni seuils'),
    ],
    13,
    [
      card(
        b('Price tables, IDs & Canadian vs French display', 'Grilles de tarifs, justificatifs et taxes'),
        b(
          'On museum, pool, and parking boards, check **who pays what** and **what card you must show**.\n• **Moins de 12 ans** = ages 0 to 11 (12-year-olds pay the next bracket!).\n• **Sur présentation d’une carte / preuve de résidence** = no card, no discount.\n• **Canada**: **16,00 $** (comma decimal, `$` after number, often *taxes en sus*). **France**: **16,00 € TTC** (tax already included).',
          'Sur les tarifs de musée, piscine ou parking, vérifiez **qui paie quel prix** et **quel justificatif montrer**.\n• **Moins de 12 ans** = de 0 à 11 ans (à 12 ans, on paie le tarif supérieur !).\n• **Sur présentation d’une carte / preuve de résidence** = sans justificatif, pas de réduction.\n• **Canada** : **16,00 $** (virgule, `$` après, souvent *taxes en sus*). **France** : **16,00 € TTC** (taxe comprise).',
        ),
      ),
      flash(
        b('Pricing, eligibility & label vocabulary', 'Mots des tarifs, conditions et étiquettes'),
        [
          ['le tarif réduit', b('reduced / concession rate', 'prix plus bas pour étudiants, aînés ou enfants')],
          ['gratuit', b('free of charge', 'à zéro dollar / zéro euro')],
          ['une pièce d’identité', b('an ID card / passport', 'document officiel avec photo')],
          ['valable jusqu’au', b('valid until', 'utilisable jusqu’à cette date')],
          ['à conserver au frais', b('keep refrigerated', 'mettre au réfrigérateur')],
          ['ne pas recongeler', b('do not refreeze', 'ne pas remettre au congélateur')],
        ],
      ),
      doc(
        DOC_MUSEE,
        b('On a regular Tuesday, how much do two adults and one 9-year-old child pay in total?', 'Un mardi ordinaire, combien paient au total deux adultes et un enfant de 9 ans ?'),
        [
          b('48,00 $', '48,00 $'),
          b('64,00 $', '64,00 $'),
          b('24,00 $', '24,00 $'),
          b('Free if they live in Québec', 'Gratuit s’ils habitent au Québec'),
        ],
        {
          timer: 40,
          explain: b('Two adults = 2 × 24 $ = 48 $. The 9-year-old is under 12, so free. Free resident admission only applies on the first Sunday of the month.', 'Deux adultes = 48 $ ; l’enfant de 9 ans entre gratuitement. La gratuité pour les résidents ne vaut que le premier dimanche du mois.'),
        },
      ),
      doc(
        DOC_LABEL_LAIT,
        b('Which rule on this cheese label is mandatory?', 'Quelle consigne de cette étiquette de fromage est impérative ?'),
        [
          b('Keep refrigerated between 2 °C and 4 °C and never freeze after opening.', 'Le garder au réfrigérateur entre 2 °C et 4 °C et ne jamais le congeler après ouverture.'),
          b('Store at room temperature until June 18, 2026.', 'Le conserver à température ambiante jusqu’au 18/06/2026.'),
          b('Eat within 2 hours of buying it.', 'Le manger dans les 2 heures suivant l’achat.'),
          b('Freeze the cheese before opening for best flavour.', 'Congeler le fromage avant ouverture.'),
        ],
        {
          timer: 40,
          explain: b('The label specifies cold storage (2 °C - 4 °C) and "Ne jamais congeler après ouverture".', 'L’étiquette demande de conserver entre 2 °C et 4 °C et interdit de congeler après ouverture.'),
        },
      ),
      doc(
        DOC_PARKING_GATINEAU,
        b('A car driver parks in this Gatineau lot on Saturday at 10:00 a.m. What does the driver pay?', 'Un automobiliste gare sa voiture dans ce parc de Gatineau le samedi à 10 h. Combien paie-t-il ?'),
        [
          b('Nothing, parking is free on weekends.', 'Rien, le stationnement est gratuit la fin de semaine.'),
          b('3,00 $ per hour because it is before 6 p.m.', '3,00 $ par heure car il est avant 18 h.'),
          b('Cars are banned on Saturdays.', 'Les voitures sont interdites le samedi.'),
          b('3,00 $ for the whole day.', '3,00 $ pour toute la journée.'),
        ],
        {
          timer: 40,
          explain: b('The 3 $/h weekday rate runs Monday to Friday only; evenings after 6 p.m. and weekends ("la fin de semaine") are free.', 'Le tarif de 3 $/h vaut du lundi au vendredi ; les soirs après 18 h et la fin de semaine sont gratuits.'),
        },
      ),
      mc(
        P.read,
        [
          b('No, you must show a valid student card to pay 16 $.', 'Non, il faut présenter une carte étudiante valide pour payer 16 $.'),
          b('Yes, everyone under 25 gets the student price automatically.', 'Oui, toute personne de moins de 25 ans paie le tarif étudiant.'),
          b('Yes, an old bus pass is enough.', 'Oui, un ancien titre de bus suffit.'),
          b('Yes, entry is always free for students.', 'Oui, l’entrée est toujours gratuite pour les étudiants.'),
        ],
        {
          fr: 'En reprenant la grille du musée (« Étudiants (avec carte valide) | 16,00 $ »), un étudiant qui a oublié sa carte à la maison peut-il obtenir le tarif à 16 $ ?',
          explain: b('"Avec carte valide" means showing a current card is required.', '« Avec carte valide » exige de présenter sa carte en cours de validité au guichet.'),
        },
      ),
      dict(
        'L’entrée est gratuite pour les enfants de moins de douze ans.',
        {
          voice: 'm',
          hint: b('Watch "gratuite" agreeing with "l’entrée" (feminine).', 'Attention à l’accord de « gratuite » avec « l’entrée ».'),
        },
      ),
      gap(
        P.completeText,
        'Ce tarif réduit est accordé sur ___ d’un justificatif. L’entrée est ___ le premier dimanche du mois pour les ___ de la province.',
        [['présentation'], ['gratuite'], ['résidents']],
        {
          choices: [
            ['présentation', 'achat', 'interdiction'],
            ['gratuite', 'fermée', 'payante'],
            ['résidents', 'camions', 'remorques'],
          ],
          explain: b('Sur présentation de = upon showing; gratuite = free; résidents = local residents.', 'On dit « sur présentation d’un justificatif », « entrée gratuite » et « résidents ».'),
        },
      ),
      ord(
        P.order,
        'Le tarif réduit est réservé aux étudiants sur présentation de leur carte.',
        {
          tr: b('The reduced rate is reserved for students upon showing their card.', 'Le tarif réduit est réservé aux étudiants sur présentation de leur carte.'),
          extra: ['jamais'],
          explain: b('Subject (Le tarif réduit) + verb (est réservé) + aux étudiants + condition (sur présentation de leur carte).', 'Le tarif réduit est réservé aux étudiants + condition sur présentation de leur carte.'),
        },
      ),
      conj(
        'pouvoir',
        b('Present tense (permission & possibility)', 'Présent (autorisation et possibilité)'),
        [
          ['je', 'peux'],
          ['tu', 'peux'],
          ['il / elle', 'peut'],
          ['nous', 'pouvons'],
          ['vous', 'pouvez'],
          ['ils / elles', 'peuvent'],
        ],
        {
          given: [0, 4],
          explain: b('Used on signs and answers: "Les résidents peuvent stationner gratuitement après 18 h."', 'Très fréquent dans les consignes : « Vous pouvez / Les visiteurs peuvent… »'),
        },
      ),
      trap(
        b('Beware "moins de" vs "au moins" and "taxes en sus"', 'Attention à « moins de » / « au moins » et « taxes en sus »'),
        b(
          'In TEF reading, **moins de 12 ans** means **strictly under 12** (0-11), whereas **au moins 12 ans** means **12 or older**! Likewise, **taxes en sus** (common in Canada) means the menu price is **not** the final sum at checkout.',
          'Dans les épreuves du TEF, **moins de 12 ans** signifie **strictement en dessous de 12 ans** (0-11), alors qu’**au moins 12 ans** signifie **12 ans et plus** ! De même, **taxes en sus** indique que le prix affiché n’est **pas** le montant final.',
        ),
      ),
    ],
    [
      b('"Moins de 12 ans" covers ages 0-11; "au moins 12 ans" means 12 or older.', '« Moins de 12 ans » couvre 0 à 11 ans ; « au moins 12 ans » signifie 12 ans ou plus.'),
      b('Reduced rates almost always require proof ("sur présentation d’une carte valide / preuve de résidence").', 'Un tarif réduit exige presque toujours un justificatif (« carte valide », « preuve de résidence »).'),
      b('In Canada, prices use a comma and "$" after the number (24,00 $) and often add taxes at checkout.', 'Au Canada, les prix s’écrivent avec une virgule et « $ » après (24,00 $), souvent hors taxes.'),
      b('Food labels separate storage rules (au réfrigérateur) from date warnings (avant le…).', 'Les étiquettes distinguent la conservation (au réfrigérateur) et la date limite (avant le…).'),
    ],
    [
      ['le tarif réduit', b('concession / discounted rate', 'tarif inférieur au plein tarif')],
      ['une preuve de résidence', b('proof of address', 'facture ou bail montrant l’adresse')],
      ['sur présentation de', b('upon showing', 'en montrant le document demandé')],
      ['la fin de semaine', b('the weekend (Québec / Canada)', 'samedi et dimanche')],
      ['congeler', b('to freeze', 'mettre au congélateur')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-01-l5-devoir-note-tef', 'tef26-ce-01-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Signs & Notices', 'Devoir noté type TEF : panneaux et avis'),
    b('Complete a timed TEF-style assessment covering signs, timetables, transit notices, labels, and multi-rule boards.', 'Réaliser un devoir noté chronométré type TEF sur panneaux, horaires, avis, étiquettes et règlements.'),
    [
      b('Answer 8 timed TEF A1 reading questions under exam pacing', 'Répondre à 8 questions chronométrées de CE A1 au rythme du TEF'),
      b('Cross-check multiple conditions simultaneously on a final capstone notice', 'Vérifier simultanément plusieurs conditions sur un document de synthèse'),
      b('Consolidate key sign, timetable, and modal verb patterns', 'Consolider le lexique et les verbes clés des panneaux publics'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Signs, Schedules & Everyday Notices', 'Devoir noté type TEF : panneaux, horaires et avis'),
        b(
          '**Exam rules (2026 TEF CE)**: 40 questions in 60 minutes on the real test, free navigation, **zero penalty for guessing**. In this graded assignment, each timed document gives **35 to 55 seconds**. Strategy: read the question first, locate the constraint (**sauf**, **interdit**, **moins de**, **gratuit**), and verify all details on the capstone notice.',
          '**Règles d’épreuve (TEF CE 2026)** : 40 questions en 60 minutes au vrai test, navigation libre, **zéro point négatif**. Dans ce devoir noté, chaque document chronométré laisse **35 à 55 secondes**. Stratégie : lisez d’abord la question, repérez la contrainte (**sauf**, **interdit**, **moins de**, **gratuit**), puis validez tous les détails sur le document final.',
        ),
      ),
      doc(
        {
          look: 'notice',
          title: b('Parc municipal Jean-Drapeau - Règlement', 'Parc municipal Jean-Drapeau - Règlement'),
          text: '• Chiens acceptés uniquement tenus en laisse sur les sentiers.\n• Accès strictement interdit aux animaux sur les aires de jeux pour enfants.\n• Barbecues interdits partout dans le parc, sauf dans la zone pique-nique Est.',
        },
        b('Where may a visitor legally use a barbecue in this park?', 'Où un visiteur a-t-il le droit d’utiliser un barbecue dans ce parc ?'),
        [
          b('In the East picnic area only', 'Dans la zone pique-nique Est uniquement'),
          b('Anywhere along the walking trails', 'N’importe où le long des sentiers'),
          b('Near the children’s playground', 'Près des aires de jeux pour enfants'),
          b('Nowhere, barbecues are banned throughout the whole park', 'Nulle part, le barbecue est interdit dans tout le parc'),
        ],
        {
          timer: 35,
          explain: b('"Sauf dans la zone pique-nique Est" creates the one legal exception.', '« Sauf dans la zone pique-nique Est » indique la seule zone autorisée.'),
        },
      ),
      doc(
        {
          look: 'notice',
          title: b('Gare SNCF de Dijon - Guichets', 'Gare SNCF de Dijon - Guichets'),
          text: 'Guichets de vente :\nLundi au samedi | 7 h 00 - 19 h 00\nDimanche et jours fériés | 9 h 00 - 17 h 00\n\nBornes automatiques de billets disponibles 24 h / 24 dans le hall principal.',
        },
        b('It is Sunday at 5:30 p.m. Can a traveller still buy a train ticket at the station?', 'Il est dimanche à 17 h 30. Un voyageur peut-il encore acheter un billet à la gare ?'),
        [
          b('Yes, by using the self-service ticket machines in the main hall.', 'Oui, grâce aux bornes automatiques dans le hall principal.'),
          b('Yes, at the staffed ticket counter, which stays open until 7 p.m.', 'Oui, au guichet qui reste ouvert jusqu’à 19 h.'),
          b('No, the station closes completely at 5 p.m. on Sundays.', 'Non, la gare ferme entièrement à 17 h le dimanche.'),
          b('Only if Monday is not a public holiday.', 'Seulement si le lundi n’est pas un jour férié.'),
        ],
        {
          timer: 35,
          explain: b('On Sundays the staffed counter closes at 17:00 (5 p.m.), so at 17:30 the 24/7 ticket machines are open.', 'Le guichet ferme à 17 h le dimanche, mais les bornes automatiques restent disponibles 24 h / 24.'),
        },
      ),
      doc(
        {
          look: 'notice',
          title: b('Immeuble Le Belvédère (Montréal)', 'Immeuble Le Belvédère (Montréal)'),
          text: 'AVIS D’ENTRETIEN\nL’ascenseur principal sera hors service ce jeudi de 13 h à 16 h pour sa révision annuelle.\nPendant cette période, veuillez emprunter l’escalier B ou l’ascenseur de service au bout du couloir.',
        },
        b('During Thursday afternoon maintenance, how can residents with heavy bags go upstairs?', 'Jeudi après-midi pendant l’entretien, comment les résidents chargés peuvent-ils monter ?'),
        [
          b('By taking the service elevator at the end of the corridor', 'En prenant l’ascenseur de service au bout du couloir'),
          b('By waiting inside the main elevator until 4 p.m.', 'En attendant dans l’ascenseur principal jusqu’à 16 h'),
          b('Only by using staircase B, as no elevator works', 'Uniquement par l’escalier B, car aucun ascenseur ne marche'),
          b('The building entrance is closed from 1 p.m. to 4 p.m.', 'L’entrée de l’immeuble est fermée de 13 h à 16 h'),
        ],
        {
          timer: 40,
          explain: b('The notice explicitly mentions a backup elevator: "ou l’ascenseur de service au bout du couloir".', 'L’avis propose deux solutions : l’escalier B ou l’ascenseur de service au bout du couloir.'),
        },
      ),
      doc(
        {
          look: 'menu',
          title: b('Boulangerie L’Épi d’Or (Tours)', 'Boulangerie L’Épi d’Or (Tours)'),
          text: 'Formule Sandwich + Boisson | 8,90 € TTC\nFormule Sandwich + Boisson + Dessert | 11,20 € TTC\n\nOffre valable du lundi au vendredi, de 11 h 30 à 14 h 30, sur place ou à emporter.',
        },
        b('When is this lunch combo NOT available?', 'Quand cette formule du midi n’est-elle PAS disponible ?'),
        [
          b('On Saturday at 12:30 p.m.', 'Le samedi à 12 h 30.'),
          b('On Tuesday at 1:45 p.m. for takeaway.', 'Le mardi à 13 h 45 à emporter.'),
          b('On Friday at noon to eat in.', 'Le vendredi à midi sur place.'),
          b('On Wednesday at 11:45 a.m.', 'Le mercredi à 11 h 45.'),
        ],
        {
          timer: 40,
          explain: b('The combo runs Monday to Friday only ("du lundi au vendredi"), so Saturday is excluded.', 'L’offre est valable uniquement du lundi au vendredi : le samedi en est exclu.'),
        },
      ),
      doc(
        {
          look: 'label',
          title: b('Produit ménager - Consignes de sécurité', 'Produit ménager - Consignes de sécurité'),
          text: 'NETTOYANT MULTI-SURFACES\nTenir hors de portée des enfants.\nNe pas mélanger avec de l’eau de Javel.\nConserver le flacon fermé dans un endroit sec et à l’abri de la lumière.',
        },
        b('Which action does this safety label forbid?', 'Quelle action cette étiquette de sécurité interdit-elle ?'),
        [
          b('Mixing the cleaner with bleach', 'Mélanger ce produit avec de l’eau de Javel'),
          b('Closing the bottle tightly after use', 'Bien refermer le flacon après usage'),
          b('Storing the bottle in a dry dark cupboard', 'Ranger le flacon dans un placard sec et sombre'),
          b('Keeping the bottle out of children’s reach', 'Placer le produit hors de portée des enfants'),
        ],
        {
          timer: 35,
          explain: b('"Ne pas mélanger avec de l’eau de Javel" forbids mixing with bleach; the other three actions are recommended.', '« Ne pas mélanger avec de l’eau de Javel » est l’interdiction ; les trois autres actions sont recommandées.'),
        },
      ),
      doc(
        {
          look: 'notice',
          title: b('Ville de Sherbrooke - Collecte des déchets', 'Ville de Sherbrooke - Collecte des déchets'),
          text: 'En raison du jour férié de lundi, la collecte des matières recyclables est reportée à vendredi matin.\nMerci de sortir votre bac bleu la veille après 19 h, ou avant 7 h le vendredi matin.',
        },
        b('What is the latest time residents can put out their blue recycling bin this week?', 'Quelle est l’heure limite pour sortir le bac bleu cette semaine ?'),
        [
          b('Friday at 7:00 a.m.', 'Vendredi avant 7 h du matin.'),
          b('Monday at 7:00 a.m.', 'Lundi avant 7 h du matin.'),
          b('Thursday before 7:00 p.m.', 'Jeudi avant 19 h.'),
          b('Friday after 7:00 p.m.', 'Vendredi après 19 h.'),
        ],
        {
          timer: 40,
          explain: b('Collection moves to Friday morning; the deadline is Thursday evening after 7 p.m. OR before 7 a.m. on Friday.', 'La collecte est reportée au vendredi ; on peut sortir le bac dès jeudi 19 h, et au plus tard avant 7 h le vendredi matin.'),
        },
      ),
      gap(
        P.completeText,
        'L’accès au laboratoire est ___ au public ; le port des lunettes est ___ , ___ pour les personnes restant derrière la vitre d’observation.',
        [['interdit'], ['obligatoire'], ['sauf']],
        {
          choices: [
            ['interdit', 'gratuit', 'inclus'],
            ['obligatoire', 'reporté', 'fermé'],
            ['sauf', 'sans', 'contre'],
          ],
          explain: b('Forbidden (interdit) to the public; safety glasses mandatory (obligatoire) except (sauf) behind the observation window.', 'Accès interdit au public, port obligatoire, sauf derrière la vitre.'),
        },
      ),
      ord(
        P.order,
        'Les visiteurs doivent présenter une pièce d’identité à l’accueil.',
        {
          tr: b('Visitors must show an ID at the reception desk.', 'Les visiteurs doivent présenter une pièce d’identité à l’accueil.'),
          extra: ['jamais'],
          explain: b('Subject (Les visiteurs) + verb (doivent présenter) + object (une pièce d’identité) + place (à l’accueil).', 'Les visiteurs doivent présenter + objet + lieu.'),
        },
      ),
      conj(
        'ouvrir',
        b('Present tense (opening hours)', 'Présent (horaires d’ouverture)'),
        [
          ['j’', 'ouvre'],
          ['tu', 'ouvres'],
          ['il / elle', 'ouvre'],
          ['nous', 'ouvrons'],
          ['vous', 'ouvrez'],
          ['ils / elles', 'ouvrent'],
        ],
        {
          given: [0, 3],
          explain: b('Ouvrir conjugates like an -er verb in the present: j’ouvre, nous ouvrons, ils ouvrent.', 'Au présent, ouvrir prend les terminaisons d’un verbe en -er : j’ouvre, nous ouvrons, les guichets ouvrent.'),
        },
      ),
      doc(
        {
          look: 'notice',
          title: b('Capstone: Centre sportif Saint-Denis - Règlement et tarifs', 'Synthèse : Centre sportif Saint-Denis - Règlement et tarifs'),
          text: 'Salles ouvertes : lundi au dimanche de 7 h à 22 h (fermé le 1er janvier et le 25 décembre).\n\nTarif séance : 6,00 € pour les habitants de la commune (sur présentation d’un justificatif de domicile), 10,00 € pour les extérieurs.\n\nChaussures de sport propres exigées. Bouteilles en verre interdites. Enfants de moins de 14 ans admis uniquement avec un responsable majeur.',
        },
        b('Capstone check: On Sunday at 8 p.m., a 15-year-old who lives in Saint-Denis brings an address proof, clean sports shoes, and a plastic water bottle. What is true?', 'Synthèse : un dimanche à 20 h, un jeune de 15 ans habitant Saint-Denis arrive avec justificatif de domicile, chaussures propres et gourde en plastique. Que se passe-t-il ?'),
        [
          b('He can enter alone and pays 6,00 €.', 'Il peut entrer seul et paie 6,00 €.'),
          b('He must come with an adult because he is under 18.', 'Il doit être accompagné d’un adulte car il a moins de 18 ans.'),
          b('He pays 10,00 € because Sundays cost extra.', 'Il paie 10,00 € car le dimanche est plus cher.'),
          b('He cannot enter because the centre closes at 7 p.m. on Sundays.', 'Il ne peut pas entrer car le centre ferme à 19 h le dimanche.'),
        ],
        {
          timer: 55,
          explain: b('Open until 22:00 every day; age 15 is over the under-14 rule so he can enter alone; local resident with proof pays 6,00 €; clean shoes and plastic bottle both follow the rules!', 'Ouvert jusqu’à 22 h tous les jours ; 15 ans >= 14 ans donc entrée seul autorisée ; habitant avec justificatif = 6,00 € ; chaussures propres et gourde plastique respectent le règlement.'),
        },
      ),
    ],
    [
      b('Cross-check all conditions on multi-rule notices: day, hour, age bracket, ID proof, and banned items.', 'Vérifiez chaque critère sur les règlements complets : jour, heure, âge, justificatif et objets interdits.'),
      b('A single backup mention ("ou l’ascenseur de service") makes "impossible" options wrong.', 'Une seule alternative mentionnée (« ou l’ascenseur de service ») rend fausse toute option disant « impossible ».'),
      b('Never leave a TEF Reading question blank: zero negative points in the 2026 exam.', 'Ne laissez jamais une question vide : il n’y a aucun point négatif au TEF 2026.'),
      b('Distinguish "avant 7 h le vendredi" (latest time) from "après 19 h la veille" (earliest time).', 'Distinguez « avant 7 h » (heure limite) et « après 19 h la veille » (heure la plus tôt).'),
    ],
    [
      ['tenu en laisse', b('kept on a leash', 'attaché avec une laisse')],
      ['une borne automatique', b('a self-service kiosk / ticket machine', 'appareil où l’on paie sans caissier')],
      ['la révision annuelle', b('annual maintenance check', 'vérification technique régulière')],
      ['hors de portée', b('out of reach', 'dans un endroit inaccessible')],
      ['un justificatif de domicile', b('proof of address', 'document prouvant où l’on habite')],
    ],
  ),
];

export default lessons;
