import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At A2 on the 2026 TEF Listening exam, practical service calls test real settlement life: medical clinic test instructions, pharmacy dosages and side-effect warnings, bank card blocks and required ID, and landlord calls about heating or water leaks. This course trains you to catch exact dosages, documents to bring, access windows, and conditional warnings on one listen.',
    'Au niveau A2 du TEF Compréhension orale 2026, les appels de services du quotidien reflètent la vie réelle : consignes d’un cabinet médical, posologie à la pharmacie, opposition bancaire et pièces justificatives, appels au propriétaire pour une fuite ou le chauffage. Ce cours vous apprend à saisir doses, documents exigés, créneaux d’intervention et mises en garde en une seule écoute.',
  ),
  outcomes: [
    b('Follow pre-appointment clinic instructions (fasting, arrival buffers, insurance cards)', 'Comprendre consignes médicales préalables (être à jeun, arriver en avance, carte d’assurance)'),
    b('Catch exact pharmacy dosages, timing with meals, and drowsiness/driving warnings', 'Saisir posologies exactes, moments de prise et contre-indications en pharmacie'),
    b('Handle bank card blocks (faire opposition), fraud checks, and address-proof requirements', 'Gérer opposition bancaire, contrôle de fraude et justificatifs d’adresse au téléphone'),
    b('Extract repair times, shutoff steps, and lease notice rules from landlord and technician calls', 'Repérer créneaux de dépannage, coupures d’eau et règles du bail avec un propriétaire'),
  ],
};

const C = 'tef26-co-05';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-05-l1-clinic-appointments-test-prep', 'tef26-co-05-l1-appels-clinique-et-examens'],
    b('Medical clinic calls & appointment prep', 'Appels médicaux et préparation d’examens'),
    b('Catch fasting rules, early arrival times, required health cards, and cancellation rules in clinic calls.', 'Comprendre consignes d’examen, arrivée anticipée, carte d’assurance maladie et règles d’annulation au téléphone.'),
    [
      b('Understand key medical instructions: être à jeun, prise de sang, sans ordonnance', 'Comprendre les consignes clés : être à jeun, prise de sang, sans ordonnance'),
      b('Separate check-in arrival time from the actual doctor appointment time', 'Distinguer l’heure d’arrivée demandée pour le dossier de l’heure du rendez-vous'),
      b('Catch cancellation notice cutoffs (24 heures à l’avance) and clinic penalties', 'Repérer le délai d’annulation sans frais (24 h à l’avance) et les pénalités'),
    ],
    12,
    [
      exam(
        b('How TEF A2 tests medical & clinic calls', 'Les appels médicaux au TEF A2'),
        b(
          'In TEF CO, clinic receptionists speak politely but pack **preparation rules** (*venez à jeun*), **arrival buffers** (*arrivez quinze minutes avant*), and **documents** (*carte d’assurance maladie / carte Vitale, ordonnance*) into one 20-second turn. Remember: **single play** and **zero penalty**, so lock onto what the patient must DO before arriving!',
          'En Compréhension orale, les secrétaires médicales enchaînent poliment **consignes** (*venez à jeun*), **avance demandée** (*15 minutes avant*) et **papiers à apporter** (*carte d’assurance maladie / carte Vitale, ordonnance*). En **écoute unique** et **sans point négatif**, retenez ce que le patient doit faire AVANT et POUR sa visite !',
        ),
      ),
      card(
        b('Essential clinic & test-prep phrases', 'Formules courantes au secrétariat médical'),
        b(
          'Listen closely for preparation rules and documents requested over the phone:',
          'Repérez ces expressions fréquentes lors d’un appel à une clinique ou un laboratoire :',
        ),
        {
          ex: [
            ['Présentez-vous à jeun pour votre prise de sang à huit heures.', b('Come fasting (without eating) for your blood test at 8 a.m.', 'Venez sans manger pour la prise de sang à 8 h.')],
            ['Arrivez quinze minutes en avance pour ouvrir votre dossier.', b('Arrive 15 minutes early to set up your patient file.', 'Venez 15 minutes avant pour créer votre dossier.')],
            ['N’oubliez pas votre ordonnance et votre carte Vitale.', b('Don’t forget your prescription and your health card.', 'Apportez votre ordonnance et votre carte d’assurance santé.')],
          ],
        },
      ),
      flash(
        b('Clinic & medical appointment vocabulary', 'Vocabulaire des appels médicaux'),
        [
          ['être à jeun', b('to be fasting (empty stomach)', 'ne pas avoir mangé ni bu sucré depuis plusieurs heures')],
          ['une prise de sang', b('a blood test', 'prélèvement de sang pour analyse')],
          ['une ordonnance', b('a doctor’s prescription', 'papier médical du médecin pour un examen ou traitement')],
          ['carte d’assurance maladie / Vitale', b('public health card (Québec / France)', 'carte officielle d’assurance santé')],
          ['en avance', b('early / ahead of schedule', 'avant l’heure fixée')],
          ['les frais d’annulation', b('cancellation fee', 'somme facturée si on annule trop tard')],
        ],
      ),
      hear(
        'Bonjour madame Roy, ici le laboratoire Saint-Charles. Votre prise de sang est prévue demain à huit heures trente. Merci de venir strictement à jeun depuis minuit : vous pouvez boire un peu d’eau plate, mais ni café, ni jus, ni petit-déjeuner.',
        b('What can Ms Roy have tomorrow morning before her 8:30 a.m. blood test?', 'Que peut prendre Mme Roy demain matin avant sa prise de sang de 8 h 30 ?'),
        [
          b('Only a little plain water', 'Seulement un peu d’eau plate.'),
          b('Black coffee without sugar', 'Un café noir sans sucre.'),
          b('Orange juice and toast', 'Un jus d’orange et du pain.'),
          b('Anything she wants before 7 a.m.', 'Tout ce qu’elle veut avant 7 h.'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('"Strictement à jeun depuis minuit" allows only a little plain water ("un peu d’eau plate"), banning coffee, juice, and breakfast.', 'À jeun depuis minuit signifie aucune boisson sucrée, ni café ni petit-déjeuner : seule l’eau plate est permise.'),
        },
      ),
      hear(
        'Clinique du Parc, bonjour. Vous avez rendez-vous avec le docteur Lemaire jeudi à dix heures quinze. Comme c’est votre première visite, merci de vous présenter à neuf heures cinquante-cinq avec votre carte d’assurance maladie et la liste de vos médicaments actuels.',
        b('At what time should this new patient arrive at the clinic on Thursday?', 'À quelle heure ce nouveau patient doit-il arriver à la clinique jeudi ?'),
        [
          b('At 9:55 a.m., bringing his health card and medication list', 'À 9 h 55, avec sa carte d’assurance maladie et la liste de ses médicaments.'),
          b('At 10:15 a.m., with no documents needed', 'À 10 h 15, sans document particulier.'),
          b('At 10:00 a.m., bringing only his prescription', 'À 10 h 00, avec seulement son ordonnance.'),
          b('On Wednesday afternoon to open his file', 'Mercredi après-midi pour ouvrir son dossier.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('The appointment is at 10:15 a.m., yet as a first-time patient he must arrive at 9:55 a.m. ("merci de vous présenter à 9 h 55") with both items.', 'Le rendez-vous est à 10 h 15, mais comme c’est sa première visite, il doit arriver à 9 h 55 avec ses pièces.'),
        },
      ),
      sort(
        b('Listen to each clinic instruction and sort it: Preparation Before Visit or Document to Bring.', 'Écoutez chaque extrait et classez : Consigne avant la visite ou Document à apporter.'),
        [b('Preparation Before Visit', 'Consigne avant la visite'), b('Document to Bring', 'Document à apporter')],
        [
          ['Ne mangez rien après minuit ce soir.', 0],
          ['Apportez votre carte d’assurance maladie valide.', 1],
          ['Arrivez vingt minutes avant votre rendez-vous.', 0],
          ['Présentez l’ordonnance signée par votre médecin.', 1],
          ['Buvez deux verres d’eau avant l’échographie.', 0],
          ['N’oubliez pas vos anciens résultats d’analyses.', 1],
        ],
        {
          listen: true,
          explain: b('Fasting, arrival time, and drinking water are prep actions; health cards, prescriptions, and old lab results are documents.', 'Jeûne, avance et eau sont des préparations ; carte, ordonnance et anciens bilans sont des documents.'),
        },
      ),
      pairs(
        P.match,
        [
          ['être à jeun', b('not having eaten anything', 'ventre vide depuis la veille')],
          ['ouvrir un dossier', b('to register as a new patient', 'créer sa fiche médicale')],
          ['une échographie', b('an ultrasound scan', 'examen médical par ultrasons')],
          ['un médecin généraliste', b('a family doctor / GP', 'médecin traitant habituel')],
          ['un spécialiste', b('a medical specialist', 'médecin d’un domaine précis')],
        ],
      ),
      gap(
        P.completeText,
        'Pour votre prise de ___ demain, venez à ___ . Pensez à apporter votre ___ et votre carte d’assurance.',
        [['sang'], ['jeun'], ['ordonnance']],
        {
          choices: [
            ['sang', 'frais', 'visite'],
            ['jeun', 'bord', 'ligne'],
            ['ordonnance', 'panne', 'caisse'],
          ],
          explain: b('Prise de sang (blood test), à jeun (fasting), ordonnance (prescription).', '« Prise de sang », « venir à jeun », « apporter votre ordonnance ».'),
        },
      ),
      ord(
        P.order,
        'Merci d’arriver quinze minutes avant votre rendez-vous.',
        {
          tr: b('Please arrive 15 minutes before your appointment.', 'Merci d’arriver quinze minutes avant votre rendez-vous.'),
          extra: ['après'],
          explain: b('Polite instruction (Merci d’arriver) + duration (quinze minutes) + avant + noun.', 'Consigne polie + durée + « avant » + rendez-vous.'),
        },
      ),
      dict(
        'Apportez votre carte d’assurance maladie et votre ordonnance.',
        {
          voice: 'f2',
          hint: b('Watch "Apportez" (-ez) and the double n in "ordonnance".', 'Attention à la terminaison -ez de « Apportez » et aux deux n de « ordonnance ».'),
        },
      ),
      say(
        'Bonjour, dois-je être à jeun pour ma prise de sang de demain matin ?',
        b('Hello, do I need to fast for my blood test tomorrow morning?', 'Bonjour, dois-je être à jeun pour ma prise de sang de demain matin ?'),
        { tip: b('Keep "à jeun" nasal and crisp (like "un"), with rising question intonation.', 'Prononcez « à jeun » comme le son « un » et faites monter la voix à la fin.') },
      ),
    ],
    [
      b('Separate the appointment hour ("à 10 h 15") from the requested arrival time ("présentez-vous à 9 h 55").', 'Distinguez l’heure du rendez-vous médical et l’heure d’arrivée demandée pour le dossier.'),
      b('"Strictement à jeun" means no food, coffee, or juice; check whether plain water is allowed.', '« Strictement à jeun » interdit café, jus et repas ; vérifiez si l’eau plate est permise.'),
      b('First-time visits normally require a health card, prescription ("ordonnance"), and current medication list.', 'Pour une première visite, préparez carte santé, ordonnance et liste de médicaments.'),
    ],
    [
      ['être à jeun', b('to fast (empty stomach)', 'ne pas manger avant un examen')],
      ['une prise de sang', b('a blood draw / blood test', 'prélèvement sanguin au laboratoire')],
      ['une ordonnance', b('a medical prescription', 'document du médecin')],
      ['en avance', b('early / ahead of time', 'plus tôt que l’heure fixée')],
      ['ouvrir un dossier', b('to open a patient file', 'inscrire ses informations pour la première fois')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-05-l2-pharmacy-dosage-warnings', 'tef26-co-05-l2-pharmacie-posologie-et-effets'],
    b('Pharmacy dosages, generics & safety warnings', 'Pharmacie : posologie, génériques et précautions'),
    b('Catch exact pill schedules, meal rules, drowsiness warnings, and stock substitutions at the pharmacy.', 'Comprendre doses, moments de prise, risques de somnolence et médicaments génériques en pharmacie.'),
    [
      b('Track how many pills/spoons, how often per day, and for how many days', 'Repérer le nombre de comprimés, la fréquence par jour et la durée totale du traitement'),
      b('Catch critical safety advice: pendant les repas, risque de somnolence, ne pas conduire', 'Saisir les mises en garde : au cours du repas, somnolence, interdiction de conduire'),
      b('Understand pharmacy stock updates ("en rupture de stock, disponible demain à 15 h") and generics', 'Comprendre ruptures de stock, délais de commande et substitution par un générique'),
    ],
    12,
    [
      trap(
        b('The dosage vs duration confusion trap', 'Le piège entre dose par prise et durée totale'),
        b(
          'In pharmacy audio, three numbers drop fast: **two tablets**, **three times a day**, **for seven days** (or **no more than six per day**!). TEF questions test whether you mixed up *how many at once* with *maximum daily dose* or *total days*!',
          'À la pharmacie, trois chiffres tombent vite : **deux comprimés**, **trois fois par jour**, **pendant sept jours** (ou **sans dépasser six par jour** !). Le piège consiste à confondre la dose unitaire, le plafond quotidien et le nombre de jours !',
        ),
      ),
      card(
        b('How pharmacists explain dosage & safety', 'Comment le pharmacien explique la posologie'),
        b(
          'Listen for clear timing markers and safety cautions:',
          'Repérez ces marqueurs horaires et avertissements essentiels :',
        ),
        {
          table: {
            head: [b('Phrase', 'Expression'), b('Meaning', 'Sens'), b('Exam focus', 'Point clé TEF')],
            rows: [
              ['un comprimé matin et soir', b('1 pill twice daily (morning & night)', '2 par jour au total'), b('Daily total = 2', 'Total par jour = 2')],
              ['au milieu / à la fin du repas', b('with / at the end of a meal', 'avec de la nourriture'), b('Do not take on empty stomach', 'Pas à jeun')],
              ['peut provoquer une somnolence', b('may cause drowsiness', 'donne envie de dormir'), b('Avoid driving / alcohol', 'Éviter conduite / alcool')],
              ['un médicament générique', b('identical generic equivalent', 'même molécule moins chère'), b('Same active ingredient', 'Même efficacité')],
            ],
          },
        },
      ),
      flash(
        b('Pharmacy & medication vocabulary', 'Vocabulaire de la pharmacie'),
        [
          ['la posologie', b('dosage instructions', 'dose et rythme d’un médicament')],
          ['un comprimé / une gélule', b('a tablet / a capsule', 'médicament solide à avaler')],
          ['provoquer une somnolence', b('to cause drowsiness', 'rendre somnolent ou fatigué')],
          ['en rupture de stock', b('out of stock', 'temporairement indisponible')],
          ['renouveler une ordonnance', b('to refill a prescription', 'obtenir de nouveau le traitement')],
          ['sans dépasser… par jour', b('without exceeding… per day', 'dose maximale quotidienne')],
        ],
      ),
      hear(
        'Voici votre antibiotique. Prenez un comprimé toutes les douze heures, de préférence à la fin d’un repas, pendant exactement huit jours. Même si la fièvre baisse au bout de trois jours, ne cessez pas le traitement avant la fin.',
        b('How long should the patient keep taking the antibiotic?', 'Pendant combien de temps le patient doit-il prendre cet antibiotique ?'),
        [
          b('For the full eight days, even if fever drops sooner', 'Pendant huit jours complets, même si la fièvre baisse plus tôt.'),
          b('For three days only, until the fever disappears', 'Pendant trois jours seulement, jusqu’à la baisse de la fièvre.'),
          b('Every eight hours for twelve days', 'Toutes les huit heures pendant douze jours.'),
          b('Twice a day on an empty stomach', 'Deux fois par jour à jeun.'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('One pill every 12 h with meals for 8 full days; stopping after 3 days when fever drops is explicitly warned against.', 'Un comprimé toutes les 12 h pendant huit jours ; il ne faut surtout pas arrêter au bout de trois jours.'),
        },
      ),
      hear(
        'Attention avec ce sirop contre la toux : prenez une cuillère le soir avant de dormir. Ce médicament entraîne une forte somnolence. Il est donc vivement déconseillé de conduire ou d’utiliser une machine après la prise.',
        b('Why does the pharmacist tell the customer to take this cough syrup only at bedtime?', 'Pourquoi le pharmacien conseille-t-il de prendre ce sirop le soir avant de dormir ?'),
        [
          b('Because it causes strong drowsiness and makes driving unsafe', 'Parce qu’il provoque une forte somnolence et rend la conduite risquée.'),
          b('Because it works only if taken on an empty stomach', 'Parce qu’il agit uniquement s’il est pris à jeun.'),
          b('Because pharmacies recommend taking all syrups at night', 'Parce que tous les sirops se prennent obligatoirement le soir.'),
          b('Because you must drive right after taking one spoonful', 'Parce qu’il faut conduire juste après avoir pris une cuillère.'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('"Entraîne une forte somnolence" (causes strong drowsiness) explains why driving is strongly discouraged ("vivement déconseillé").', 'Il provoque une forte somnolence, d’où la recommandation d’éviter la conduite.'),
        },
      ),
      hear(
        'Allô madame Bouchard, ici la pharmacie du Coin. La marque originale de votre crème n’est plus en stock avant vendredi, mais nous avons le générique exact en rayon dès maintenant. Préférez-vous passer chercher le générique aujourd’hui ou attendre vendredi ?',
        b('What can Ms Bouchard get today at the pharmacy?', 'Que peut récupérer Mme Bouchard dès aujourd’hui à la pharmacie ?'),
        [
          b('The exact generic version of her cream', 'La version générique exacte de sa crème.'),
          b('The original brand cream at half price', 'La crème de marque originale à moitié prix.'),
          b('Nothing at all until next Friday', 'Rien du tout avant vendredi prochain.'),
          b('A brand-new prescription from her doctor', 'Une toute nouvelle ordonnance de son médecin.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('The original brand arrives Friday, yet the exact generic equivalent is on the shelf ("en rayon dès maintenant") today.', 'La marque originale est en rupture jusqu’à vendredi, mais le générique est disponible tout de suite.'),
        },
      ),
      sort(
        b('Listen to each pharmacy phrase and sort it: Dosage / Schedule or Warning / Precaution.', 'Écoutez chaque extrait et classez : Dose / Rythme ou Précaution / Interdiction.'),
        [b('Dosage / Schedule', 'Dose / Rythme'), b('Warning / Precaution', 'Précaution / Danger')],
        [
          ['Avalez deux gélules chaque matin avec un grand verre d’eau.', 0],
          ['Ce traitement peut provoquer des vertiges au volant.', 1],
          ['Espacez les prises d’au moins six heures.', 0],
          ['Ne dépassez jamais quatre grammes par vingt-quatre heures.', 1],
          ['Poursuivez le sirop pendant cinq jours complets.', 0],
          ['Évitez toute consommation d’alcool durant la cure.', 1],
        ],
        {
          listen: true,
          explain: b('Counts, morning timings, and 6-hour spacing give the schedule; dizziness, daily caps, and alcohol bans are warnings.', 'Nombre de gélules et intervalles forment la posologie ; vertiges, plafond et alcool sont des précautions.'),
        },
      ),
      gap(
        P.completeText,
        'Prenez un ___ au milieu du repas, sans ___ trois prises par jour. En cas de ___ , évitez de prendre la voiture.',
        [['comprimé'], ['dépasser'], ['somnolence']],
        {
          choices: [
            ['comprimé', 'sirop', 'rayon'],
            ['dépasser', 'renouveler', 'conduire'],
            ['somnolence', 'rupture', 'ordonnance'],
          ],
          explain: b('Un comprimé (one tablet), sans dépasser (without exceeding), somnolence (drowsiness).', '« Un comprimé », « sans dépasser trois prises », « en cas de somnolence ».'),
        },
      ),
      ord(
        P.order,
        'Ne cessez jamais ce traitement sans avis médical.',
        {
          tr: b('Never stop this treatment without medical advice.', 'Ne cessez jamais ce traitement sans avis médical.'),
          extra: ['toujours'],
          explain: b('Negative imperative: Ne + verb + jamais + object + sans avis médical.', 'Impératif négatif : Ne cessez jamais + complément + condition.'),
        },
      ),
      conj(
        'suivre',
        b('Present tense (following a medical treatment)', 'Présent (suivre un traitement médical)'),
        [
          ['je', 'suis'],
          ['tu', 'suis'],
          ['il / elle', 'suit'],
          ['nous', 'suivons'],
          ['vous', 'suivez'],
          ['ils / elles', 'suivent'],
        ],
        {
          given: [0, 3],
          explain: b('Note that "je suis" matches both être (I am) and suivre (I follow), while plural uses the -v- stem (nous suivons).', '« Je suis » sert pour être et suivre ; au pluriel, on garde le radical suiv- (nous suivons).'),
        },
      ),
      tip(
        b('Check "renouvellement" vs "nouvelle ordonnance"', 'Distinguer « renouvellement » et « nouvelle ordonnance »'),
        b(
          'If a pharmacist says **votre ordonnance est renouvelable deux fois**, you can pick up two more refills directly at the pharmacy without returning to the doctor. If **elle est expirée**, you must book a new doctor visit first!',
          'Si votre ordonnance est **renouvelable deux fois**, la pharmacie peut vous délivrer encore deux boîtes sans revoir le médecin. Si **elle est expirée**, il faut d’abord consulter !',
        ),
      ),
    ],
    [
      b('Keep unit dose ("1 comprimé"), frequency ("toutes les 12 h"), and total duration ("8 jours") strictly separate.', 'Séparez bien dose par prise, intervalle horaire et durée totale du traitement.'),
      b('Listen for meal and driving precautions: "à la fin du repas", "somnolence", "déconseillé de conduire".', 'Repérez les consignes liées aux repas et à la conduite (« somnolence », « déconseillé de conduire »).'),
      b('When an original medicine is out of stock ("en rupture"), pharmacists often propose an identical generic.', 'En cas de rupture de stock, le pharmacien propose souvent un générique identique.'),
    ],
    [
      ['la posologie', b('dosage and schedule', 'dose et fréquence du médicament')],
      ['un comprimé', b('a tablet / pill', 'médicament rond à avaler')],
      ['la somnolence', b('drowsiness / sleepiness', 'envie de dormir')],
      ['en rupture de stock', b('out of stock', 'épuisé temporairement')],
      ['renouvelable', b('refillable', 'qu’on peut obtenir plusieurs fois sans revoir le médecin')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-05-l3-bank-card-block-accounts', 'tef26-co-05-l3-banque-opposition-carte-et-compte'],
    b('Bank calls: card blocks & account opening', 'Appels bancaires : opposition et ouverture de compte'),
    b('Navigate card-blocking calls, suspicious payment checks, withdrawal limit shifts, and proof-of-address rules.', 'Gérer appels de carte perdue, vérifications de fraude, plafonds de retrait et justificatifs d’adresse.'),
    [
      b('Understand urgent bank verbs: faire opposition, bloquer, débloquer, contester un paiement', 'Comprendre les verbes bancaires : faire opposition, bloquer, débloquer, contester'),
      b('Identify accepted proof-of-address documents for newcomers opening an account', 'Repérer les justificatifs de domicile acceptés pour ouvrir un compte'),
      b('Handle a live phone call to report a lost debit card and request a replacement', 'Gérer en direct un appel au service d’opposition pour bloquer une carte perdue'),
    ],
    13,
    [
      card(
        b('Key expressions in Francophone bank calls', 'Expressions clés des appels bancaires'),
        b(
          'Whether calling Desjardins, Banque Nationale, or BNP, the same four actions appear on the TEF:',
          'Que vous appeliez une banque canadienne ou française, ces quatre actions reviennent au TEF :',
        ),
        {
          ex: [
            ['Je veux faire opposition sur ma carte bancaire perdue.', b('I want to cancel/block my lost bank card.', 'Je demande le blocage définitif de ma carte perdue.')],
            ['Votre bail signé sert de justificatif de domicile.', b('Your signed lease serves as proof of address.', 'Votre contrat de location prouve votre adresse.')],
            ['Nous pouvons relever votre plafond de retrait pour une semaine.', b('We can raise your withdrawal limit for one week.', 'Nous augmentons temporairement le montant maximal.')],
          ],
        },
      ),
      flash(
        b('Banking & fraud-desk vocabulary', 'Vocabulaire bancaire et sécurité'),
        [
          ['faire opposition (sur une carte)', b('to block / cancel a lost or stolen card', 'bloquer définitivement une carte perdue ou volée')],
          ['un justificatif de domicile', b('proof of address (bill or lease)', 'document prouvant votre adresse')],
          ['un virement bancaire', b('a bank transfer', 'envoi d’argent vers un autre compte')],
          ['le plafond de paiement / retrait', b('spending / withdrawal limit', 'montant maximal autorisé par jour ou semaine')],
          ['une opération suspecte', b('a suspicious transaction', 'paiement inhabituel repéré par la banque')],
          ['le relevé d’identité bancaire (RIB)', b('bank account details sheet', 'fiche avec vos numéros de compte')],
        ],
      ),
      hear(
        'Service sécurité de votre banque, bonjour. Nous avons bloqué par précaution un achat en ligne de six-cents dollars effectué ce matin dans un autre pays. Si c’est bien vous, répondez à ce message pour débloquer votre carte. Sinon, appelez-nous tout de suite pour faire opposition et commander une nouvelle carte.',
        b('What happened to the customer’s bank card this morning, and what if they did NOT make the $600 purchase?', 'Qu’est-il arrivé à la carte ce matin et que faire si le client N’A PAS fait cet achat de 600 $ ?'),
        [
          b('The $600 purchase was blocked; call immediately to cancel the card and order a new one.', 'L’achat a été bloqué ; il faut appeler tout de suite pour faire opposition et commander une nouvelle carte.'),
          b('The $600 payment succeeded and cannot be cancelled.', 'Le paiement de 600 $ est passé et ne peut plus être annulé.'),
          b('Reply OUI so the bank sends a refund automatically.', 'Répondre OUI pour recevoir automatiquement un remboursement.'),
          b('Go to another country to pick up a replacement card.', 'Se rendre dans un autre pays pour retirer une carte.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('The bank temporarily blocked the $600 payment; if the customer did not make it ("Sinon"), they must call right away to cancel ("faire opposition") and replace the card.', 'La banque a bloqué l’achat suspect ; si ce n’est pas le client, il doit appeler tout de suite pour faire opposition.'),
        },
      ),
      hear(
        'Bonjour monsieur, bienvenue chez nous. Pour ouvrir votre premier compte bancaire au Canada, il nous faut deux pièces : votre passeport valide avec permis d’études ou de travail, ainsi qu’un justificatif d’adresse récent. Si vous n’avez pas encore de facture d’électricité à votre nom, votre bail signé fera parfaitement l’affaire.',
        b('What can a newcomer who has no utility bill yet bring as proof of address?', 'Que peut présenter un nouvel arrivant qui n’a pas encore de facture d’électricité comme justificatif d’adresse ?'),
        [
          b('His signed apartment lease', 'Son bail signé.'),
          b('Only his passport without any address document', 'Uniquement son passeport sans preuve d’adresse.'),
          b('A bank card from his previous country', 'Une carte bancaire de son pays d’origine.'),
          b('An electricity bill belonging to a friend', 'La facture d’électricité d’un ami.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('"Votre bail signé fera parfaitement l’affaire" means a signed lease works fine instead of a utility bill.', 'Le bail signé remplace parfaitement la facture d’électricité comme justificatif d’adresse.'),
        },
      ),
      hear(
        'Bonjour madame Martin, c’est Julien de votre agence bancaire. Comme vous partez en voyage vendredi, j’ai bien relevé votre plafond de carte à trois-mille euros pendant quinze jours. N’oubliez pas d’effectuer un petit retrait au distributeur avant votre départ pour activer ce nouveau plafond.',
        b('What extra step must Ms Martin do before leaving on Friday for the higher limit to work?', 'Quelle étape supplémentaire Mme Martin doit-elle faire avant vendredi pour activer son nouveau plafond ?'),
        [
          b('Make a small ATM withdrawal before departing', 'Faire un petit retrait au distributeur avant son départ.'),
          b('Sign a new contract inside the bank branch on Friday', 'Signer un nouveau contrat au guichet vendredi.'),
          b('Call Julien back in 15 days to confirm her trip', 'Rappeler Julien dans quinze jours pour confirmer son voyage.'),
          b('Pay 3,000 euros at the ticket counter', 'Payer trois mille euros au guichet.'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('She must do a small ATM withdrawal ("un petit retrait au distributeur") before leaving to activate the higher limit.', 'Elle doit faire un petit retrait au distributeur avant de partir pour que le nouveau plafond soit actif.'),
        },
      ),
      dlg(
        b('Phone call: blocking a lost debit card', 'Appel : faire opposition sur une carte perdue'),
        b('You listen to a live call to a bank’s 24/7 card-blocking line after losing a wallet. Listen and choose the right reply.', 'Vous écoutez un appel au service d’opposition bancaire suite à la perte d’un portefeuille.'),
        [['Conseillère', 'f2'], ['Client', 'm']],
        [
          [0, 'Service opposition cartes, bonjour. Vous souhaitez bloquer une carte perdue ou volée ?', 'Card cancellation desk, hello. Are you calling to block a lost or stolen card?'],
          [1, 'Oui, bonjour madame. Je viens de perdre mon portefeuille dans le métro il y a vingt minutes.', 'Yes, hello. I just lost my wallet in the metro twenty minutes ago.'],
          [0, 'Je bloque votre carte immédiatement. Aucun paiement n’a été fait depuis midi. Souhaitez-vous recevoir la nouvelle carte à votre agence ou par courrier chez vous ?', 'I’m blocking your card right away. No payments were made since noon. Would you like the new card sent to your branch or mailed home?'],
          [1, {
            options: [
              'Par courrier à mon domicile, s’il vous plaît. Dans combien de jours va-t-elle arriver ?',
              'Non merci, gardez mon ancienne carte active encore deux jours.',
              'Dans le métro, près de la station où je l’ai perdue.',
            ],
            explain: b('Choosing home mail delivery ("par courrier à mon domicile") and asking the delivery timeframe is the clear, natural A2 reply.', 'Choisir la livraison à domicile et demander le délai est la réponse logique.'),
          }],
          [0, 'Elle arrivera sous quatre jours ouvrables, avec un nouveau code secret envoyé séparément.', 'It will arrive within four business days, with a new PIN mailed separately.'],
        ],
        true,
      ),
      dict(
        'Je souhaite faire opposition sur ma carte bancaire perdue.',
        {
          voice: 'm',
          hint: b('Watch "souhaite" and double p in "opposition".', 'Attention à « souhaite » et aux deux p de « opposition ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['faire opposition', b('to cancel a lost/stolen card', 'bloquer une carte définitivement')],
          ['un distributeur (DAB / guichet)', b('an ATM cash machine', 'machine pour retirer de l’argent')],
          ['un virement', b('a wire / bank transfer', 'envoi d’argent d’un compte à un autre')],
          ['un plafond', b('a spending/withdrawal cap', 'limite maximale autorisée')],
          ['sous quatre jours ouvrables', b('within 4 business days', 'en quatre jours travaillés')],
        ],
      ),
      gap(
        P.completeText,
        'Votre ___ signé remplace la facture comme ___ de domicile. Faites un retrait au ___ pour activer votre nouveau plafond.',
        [['bail'], ['justificatif'], ['distributeur']],
        {
          choices: [
            ['bail', 'virement', 'code'],
            ['justificatif', 'plafond', 'achat'],
            ['distributeur', 'dossier', 'passeport'],
          ],
          explain: b('Bail signé (signed lease), justificatif de domicile (proof of address), distributeur (ATM).', '« Bail signé », « justificatif de domicile », « retrait au distributeur ».'),
        },
      ),
      ord(
        P.order,
        'Votre nouvelle carte arrivera sous quatre jours ouvrables.',
        {
          tr: b('Your new card will arrive within four business days.', 'Votre nouvelle carte arrivera sous quatre jours ouvrables.'),
          extra: ['hier'],
          explain: b('Subject (Votre nouvelle carte) + future verb (arrivera) + timeframe (sous quatre jours ouvrables).', 'Sujet + verbe au futur + délai.'),
        },
      ),
      say(
        'Bonjour, j’appelle pour faire opposition sur ma carte bancaire qui a été volée.',
        b('Hello, I’m calling to cancel my bank card that was stolen.', 'Bonjour, j’appelle pour faire opposition sur ma carte bancaire qui a été volée.'),
        { tip: b('Keep "faire opposition" connected smoothly on the /r/ before "opposition".', 'Liez nettement « faire opposition » sans pause entre les deux mots.') },
      ),
    ],
    [
      b('"Faire opposition" permanently cancels a lost/stolen card, whereas a temporary block can be lifted.', '« Faire opposition » bloque définitivement la carte, tandis qu’un blocage temporaire peut être levé.'),
      b('A signed apartment lease ("bail signé") is widely accepted as proof of address for newcomers.', 'Un bail signé sert de justificatif d’adresse quand on n’a pas encore de facture.'),
      b('Watch follow-up steps in bank calls, like activating a raised limit at an ATM before travelling.', 'Repérez l’action de validation demandée (par exemple un retrait au distributeur avant le départ).'),
    ],
    [
      ['faire opposition', b('to cancel a lost/stolen card', 'bloquer une carte perdue ou volée')],
      ['un justificatif de domicile', b('proof of address', 'papier qui prouve votre adresse')],
      ['le plafond (bancaire)', b('card spending/withdrawal limit', 'montant maximal autorisé')],
      ['le distributeur', b('ATM cash machine', 'appareil pour retirer des billets')],
      ['les jours ouvrables', b('business / working days', 'jours travaillés hors dimanches et fériés')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-05-l4-housing-repairs-leases', 'tef26-co-05-l4-logement-pannes-et-bail'],
    b('Housing, landlord & repair technician calls', 'Logement : propriétaire, pannes et bail'),
    b('Understand water-leak shutoff instructions, heating repair windows, intercom codes, and lease notice rules.', 'Comprendre consignes en cas de fuite, créneaux de réparation du chauffage, codes d’entrée et préavis du bail.'),
    [
      b('Catch immediate damage-control instructions before a plumber or technician arrives', 'Saisir les gestes d’urgence avant l’arrivée du plombier ou du technicien'),
      b('Follow landlord entry consent and access details (code d’entrée, laisser les clés au concierge)', 'Comprendre l’autorisation d’accès et la remise des clés au concierge'),
      b('Distinguish tenant duties from landlord repairs and notice deadlines (préavis)', 'Distinguer réparations du propriétaire, obligations du locataire et préavis de départ'),
    ],
    13,
    [
      tip(
        b('Track the emergency action vs the scheduled visit', 'Distinguez le geste immédiat du rendez-vous planifié'),
        b(
          'In housing repair calls, the landlord or plumber gives **two instructions**: what to do **right now** (*coupez l’arrivée d’eau sous l’évier*) and **when** help arrives (*le plombier passe demain entre 9 h et 11 h*). Don’t confuse the urgent prevention step with the repair appointment!',
          'Lors d’une panne de logement, le propriétaire ou le plombier donne **deux consignes** : quoi faire **tout de suite** (*fermez le robinet d’arrêt sous l’évier*) et **quand** il passe (*demain entre 9 h et 11 h*). Ne confondez pas les deux moments !',
        ),
      ),
      flash(
        b('Housing & apartment repair vocabulary', 'Vocabulaire du logement et du dépannage'),
        [
          ['une fuite d’eau / un dégât d’eau', b('a water leak / water damage', 'écoulement d’eau anormal dans un logement')],
          ['couper l’arrivée d’eau', b('to shut off the water supply', 'fermer le robinet principal d’eau')],
          ['le robinet d’arrêt', b('the shutoff valve', 'valve qui coupe l’eau du logement')],
          ['le préavis de départ', b('notice to move out', 'délai légal avant de quitter un logement')],
          ['l’état des lieux (m.)', b('move-in / move-out inspection', 'constat écrit de l’état du logement')],
          ['l’interphone / le code d’accès', b('the intercom / door entry code', 'système pour ouvrir la porte d’entrée')],
        ],
      ),
      hear(
        'Allô madame Garnier, c’est votre propriétaire monsieur Petit. J’ai bien reçu votre photo pour la fuite sous le lavabo. Le plombier ne peut pas venir avant demain neuf heures. En attendant, fermez vite le robinet d’arrêt situé derrière la porte des toilettes et posez une bassine dessous.',
        b('What must Ms Garnier do right away while waiting for the plumber tomorrow at 9 a.m.?', 'Que doit faire Mme Garnier tout de suite en attendant le plombier demain à 9 h ?'),
        [
          b('Shut off the valve behind the toilet door and place a basin under the leak', 'Fermer le robinet d’arrêt derrière la porte des toilettes et mettre une bassine dessous.'),
          b('Call a different plumber to come tonight', 'Appeler un autre plombier pour qu’il vienne ce soir.'),
          b('Leave the tap running until 9 a.m. tomorrow', 'Laisser couler l’eau jusqu’à demain 9 h.'),
          b('Move out of the apartment until the leak stops', 'Quitter son logement jusqu’à la fin de la fuite.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('While waiting until 9 a.m. tomorrow, she must immediately close the shutoff valve ("fermez le robinet d’arrêt") and put a basin underneath.', 'En attendant demain 9 h, elle doit couper le robinet d’arrêt derrière les toilettes et poser une bassine.'),
        },
      ),
      hear(
        'Bonjour aux locataires du troisième étage, ici la gérance immobilière. Le chauffagiste interviendra jeudi matin entre huit heures et midi pour purger tous les radiateurs. Si vous êtes absent, merci de déposer un double de vos clés chez le concierge avant mercredi dix-huit heures.',
        b('What should a tenant who works Thursday morning do?', 'Que doit faire un locataire qui travaille jeudi matin et ne sera pas chez lui ?'),
        [
          b('Leave a spare key with the building janitor before Wednesday 6:00 p.m.', 'Déposer un double de ses clés chez le concierge avant mercredi 18 h.'),
          b('Ask the heating technician to come on Friday evening instead', 'Demander au chauffagiste de repasser vendredi soir.'),
          b('Leave the apartment front door unlocked on Thursday', 'Laisser la porte de l’appartement ouverte sans clé jeudi.'),
          b('Cancel the radiator maintenance for the third floor', 'Annuler l’entretien des radiateurs du troisième étage.'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('Absent tenants must drop a spare key ("un double de vos clés") with the janitor before Wednesday at 6:00 p.m.', 'Les absents doivent laisser un double des clés au concierge avant mercredi 18 h.'),
        },
      ),
      hear(
        'Bonjour monsieur Morel, ici l’agence ImmoNord concernant votre appartement rue Laurier. Votre bail se termine le trente juin. Pour partir sans payer un mois de plus, vous devez nous envoyer votre lettre de préavis par courrier recommandé au plus tard le trente et un mai.',
        b('By what date must Mr Morel send his registered notice letter to leave at the end of June without extra rent?', 'Au plus tard à quelle date M. Morel doit-il envoyer sa lettre recommandée de préavis ?'),
        [
          b('By May 31', 'Le 31 mai au plus tard.'),
          b('On June 30', 'Le 30 juin.'),
          b('In July after moving out', 'En juillet après son déménagement.'),
          b('Any day in June by text message', 'N’importe quel jour de juin par simple SMS.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('His lease ends June 30, so his registered notice ("courrier recommandé") must be sent by May 31 ("au plus tard le trente et un mai").', 'Son préavis doit partir par lettre recommandée au plus tard le 31 mai pour éviter de payer un mois supplémentaire.'),
        },
      ),
      hear(
        'Bonjour, c’est Thomas, le technicien fibre optique. Je suis bien prévu demain après-midi entre quatorze heures et seize heures pour raccorder votre logement. Par contre, mon bon d’intervention n’indique ni votre numéro d’appartement ni le code de l’interphone. Rappelez-moi ce soir au zéro-six pour me les confirmer.',
        b('Why is Thomas calling his customer ahead of tomorrow’s internet installation?', 'Pourquoi Thomas appelle-t-il son client avant l’installation internet de demain ?'),
        [
          b('To get the apartment number and intercom code missing from his work order', 'Pour obtenir le numéro d’appartement et le code d’interphone manquants.'),
          b('To cancel tomorrow’s 2:00 p.m. installation appointment', 'Pour annuler le rendez-vous d’installation de demain à 14 h.'),
          b('To ask the customer to buy a new fibre-optic cable tonight', 'Pour demander au client d’acheter un câble fibre ce soir.'),
          b('To move the visit to tomorrow morning at 8:00 a.m.', 'Pour avancer son passage à demain matin 8 h.'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('His work order ("bon d’intervention") lacks both the apartment number and intercom code, so he asks the customer to call back tonight.', 'Il manque le numéro d’appartement et le code d’interphone sur son bon d’intervention.'),
        },
      ),
      sort(
        b('Listen to each housing statement and sort it: Emergency / Repair Action or Lease / Building Rule.', 'Écoutez chaque phrase et classez : Geste de dépannage ou Règle du bail / de l’immeuble.'),
        [b('Emergency / Repair Action', 'Geste de dépannage'), b('Lease / Building Rule', 'Règle du bail')],
        [
          ['Coupez l’arrivée d’eau sous l’évier immédiatement.', 0],
          ['Envoyez votre préavis un mois avant votre départ.', 1],
          ['Débranchez le disjoncteur avant de toucher la prise.', 0],
          ['L’état des lieux de sortie aura lieu le trente juin.', 1],
          ['Placez une serviette devant la porte du balcon.', 0],
          ['Il est interdit de sous-louer sans accord écrit.', 1],
        ],
        {
          listen: true,
          explain: b('Shutting off water, cutting breakers, and towels handle physical emergencies; notice, inspections, and subletting belong to lease rules.', 'Couper l’eau, le courant ou éponger sont des gestes d’urgence ; préavis, état des lieux et sous-location sont des règles du bail.'),
        },
      ),
      dict(
        'Fermez le robinet d’arrêt et posez une bassine dessous.',
        {
          voice: 'f',
          hint: b('Watch "Fermez" (-ez), "robinet d’arrêt", and "dessous" (-ss-).', 'Attention à « Fermez », « robinet d’arrêt » et « dessous ».'),
        },
      ),
      gap(
        P.completeText,
        'Si vous êtes absent jeudi, laissez un ___ des clés chez le ___ . Pour résilier votre bail, envoyez votre ___ avant le trente et un mai.',
        [['double'], ['concierge'], ['préavis']],
        {
          choices: [
            ['double', 'robinet', 'loyer'],
            ['concierge', 'chauffagiste', 'plombier'],
            ['préavis', 'interphone', 'virement'],
          ],
          explain: b('Un double des clés (a spare key), le concierge (building janitor), le préavis (move-out notice).', '« Un double des clés », « le concierge », « votre préavis ».'),
        },
      ),
      ord(
        P.order,
        'Le chauffagiste passera entre neuf heures et midi.',
        {
          tr: b('The heating technician will come between 9 a.m. and noon.', 'Le chauffagiste passera entre neuf heures et midi.'),
          extra: ['sous'],
          explain: b('Subject (Le chauffagiste) + future verb (passera) + time range (entre… et…).', 'Sujet + verbe au futur + plage horaire.'),
        },
      ),
      conj(
        'devoir',
        b('Present tense (stating duties in housing & service calls)', 'Présent (exprimer une obligation au téléphone)'),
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
          explain: b('Watch three stems: doi- (je dois), dev- (nous devons, vous devez), and doiv- (ils doivent).', 'Trois bases : doi- au singulier, dev- pour nous/vous, et doiv- pour ils/elles.'),
        },
      ),
    ],
    [
      b('In housing leaks, catch the immediate shutoff step separately from tomorrow’s repair slot.', 'Lors d’une fuite, séparez le geste immédiat (couper l’eau) de l’heure de venue du plombier.'),
      b('"Un double des clés" + "le concierge" is the standard solution when repairs happen while you work.', 'Laisser un double des clés au concierge permet l’accès quand vous êtes au travail.'),
      b('Notice deadlines ("préavis par courrier recommandé") often have strict calendar cutoffs.', 'Les préavis de départ imposent une forme précise (recommandé) et une date limite stricte.'),
    ],
    [
      ['le robinet d’arrêt', b('water shutoff valve', 'robinet pour couper l’arrivée d’eau')],
      ['un double des clés', b('a spare set of keys', 'copie des clés du logement')],
      ['le préavis', b('advance move-out notice', 'lettre annonçant le départ du logement')],
      ['l’état des lieux', b('move-in/out condition inspection', 'inventaire de l’état de l’appartement')],
      ['le bon d’intervention', b('technician work order', 'fiche de mission du technicien')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-05-l5-devoir-note-tef', 'tef26-co-05-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Service Calls', 'Devoir noté type TEF : appels de services'),
    b('Pass a timed TEF A2 assessment across clinic prep, child vs adult medication, bank limits, condo notices, insurance claims, and a settlement capstone.', 'Réussir un devoir noté chronométré type TEF sur clinique, pharmacie, banque, logement, assurance et accueil des nouveaux arrivants.'),
    [
      b('Solve 7 realistic A2 service-call recordings under 35-40 second countdowns', 'Réussir 7 enregistrements réalistes d’appels de services sous chrono de 35 à 40 secondes'),
      b('Spot conditional requirements, exact document pairs, and age-specific dosages accurately', 'Distinguer conditions, pièces justificatives exactes et posologies selon l’âge'),
      b('Track multi-step settlement instructions in the final newcomer service-desk capstone', 'Suivre plusieurs démarches simultanées dans l’appel final de synthèse'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Clinic, Pharmacy, Bank & Housing (A2)', 'Devoir noté type TEF : clinique, pharmacie, banque et logement (A2)'),
        b(
          '**2026 TEF CO Rules**: Every clip plays **once only** with a timer (35-40 s). Focus on **what document is missing**, **what dose applies to whom**, and **what action must happen before the deadline**. Zero penalty for guessing, so never leave a question blank!',
          '**Règles du TEF CO 2026** : chaque extrait passe **une seule fois** avec chrono (35-40 s). Guettez **le document manquant**, **la dose exacte selon la personne** et **l’action à faire avant la date limite**. Aucun point négatif : répondez à chaque question !',
        ),
      ),
      hear(
        'Centre d’imagerie médicale Belvédère, bonjour. Je vous appelle pour votre radio du genou prévue demain à onze heures. Vous n’avez pas besoin d’être à jeun, mais portez des vêtements confortables sans fermeture éclair métallique et présentez-vous dix minutes avant avec votre ordonnance.',
        b('What should the patient wear and bring for tomorrow’s 11:00 a.m. knee X-ray?', 'Comment le patient doit-il s’habiller et que doit-il apporter pour sa radio de demain à 11 h ?'),
        [
          b('Comfortable clothes without metal zippers, plus the prescription', 'Des vêtements confortables sans fermeture métallique, avec son ordonnance.'),
          b('Fasting clothes only, arriving after 11:00 a.m.', 'Venir à jeun après 11 h sans ordonnance.'),
          b('Warm winter clothes with metal buttons', 'Des vêtements d’hiver avec boutons en métal.'),
          b('No prescription is needed if he arrives 10 minutes early.', 'Aucune ordonnance n’est demandée s’il arrive dix minutes avant.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Fasting is NOT needed ("pas besoin d’être à jeun"); he must wear clothes without metal zippers and bring his prescription 10 minutes early.', 'Pas besoin d’être à jeun ; il faut éviter le métal sur les vêtements et apporter l’ordonnance dix minutes avant.'),
        },
      ),
      hear(
        'Attention avec ce médicament contre la fièvre : pour votre fille de six ans, donnez une demi-dose à la pipette toutes les six heures. Pour un adulte, la dose normale est de deux comprimés toutes les six heures, sans jamais dépasser huit comprimés par jour.',
        b('How much medicine should be given to the six-year-old daughter?', 'Quelle quantité de médicament faut-il donner à la fillette de six ans ?'),
        [
          b('Half a dose with the dropper every six hours', 'Une demi-dose à la pipette toutes les six heures.'),
          b('Two tablets every six hours', 'Deux comprimés toutes les six heures.'),
          b('Eight tablets per day maximum', 'Huit comprimés par jour au maximum.'),
          b('One full dropper every two hours', 'Une pipette entière toutes les deux heures.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Do not mix up the child dose (half a dose with the dropper every 6 h) with the adult dose (2 tablets every 6 h, max 8/day).', 'Ne confondez pas la dose enfant (une demi-dose à la pipette toutes les 6 h) et la dose adulte (deux comprimés).'),
        },
      ),
      hear(
        'Bonjour monsieur Leroy, ici votre conseillère bancaire. Votre nouveau chéquier est arrivé à l’agence. Vous avez trente jours pour venir le retirer au guichet avec une pièce d’identité. Si quelqu’un vient le chercher pour vous, il devra présenter une procuration signée et sa propre carte d’identité.',
        b('What happens if Mr Leroy sends his wife to pick up his new checkbook at the bank?', 'Que doit présenter la femme de M. Leroy si elle va chercher son chéquier à sa place ?'),
        [
          b('A signed authorization (procuration) and her own ID card', 'Une procuration signée et sa propre pièce d’identité.'),
          b('Only Mr Leroy’s old bank card', 'Uniquement l’ancienne carte bancaire de M. Leroy.'),
          b('Nothing at all, because she is married to him', 'Aucun papier particulier puisqu’elle est son épouse.'),
          b('A signed authorization is not allowed; only Mr Leroy can enter the branch.', 'Personne d’autre ne peut le retirer, même avec une procuration.'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('Someone else picking it up needs both a signed proxy letter ("procuration signée") and their own ID card.', 'Un tiers doit présenter à la fois une procuration signée et sa propre carte d’identité.'),
        },
      ),
      hear(
        'Message important du syndic de l’immeuble : l’ascenseur sera arrêté pour révision complète ce mardi de huit heures trente à seize heures trente. Par contre, l’accès au garage souterrain par la rampe extérieure reste ouvert normalement toute la journée.',
        b('Which building facility will be unusable on Tuesday from 8:30 a.m. to 4:30 p.m.?', 'Quel équipement de l’immeuble sera inutilisable mardi de 8 h 30 à 16 h 30 ?'),
        [
          b('The elevator only; the underground garage ramp stays open', 'Uniquement l’ascenseur ; l’accès au garage souterrain reste ouvert.'),
          b('Both the elevator and the underground garage', 'L’ascenseur et le garage souterrain en même temps.'),
          b('Only the outside garage ramp until 4:30 p.m.', 'Uniquement la rampe extérieure du garage jusqu’à 16 h 30.'),
          b('The elevator is stopped all week until Friday.', 'L’ascenseur reste arrêté toute la semaine jusqu’à vendredi.'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('The elevator stops Tuesday 8:30-16:30, whereas ("par contre") the underground garage stays open normally.', 'Seul l’ascenseur est arrêté mardi ; par contre, le garage souterrain reste accessible toute la journée.'),
        },
      ),
      hear(
        'Bonjour madame, ici votre assureur habitation suite à votre déclaration de dégât d’eau. Pour ouvrir votre dossier d’indemnisation, envoyez-nous par courriel dans les cinq jours trois photos claires du plafond abîmé ainsi que la facture du plombier. Sans ces deux pièces, aucun remboursement ne pourra démarrer.',
        b('What two documents must the tenant email within five days to start her water-damage claim?', 'Quels deux éléments la locataire doit-elle envoyer par courriel sous cinq jours pour être indemnisée ?'),
        [
          b('Three clear photos of the damaged ceiling and the plumber’s invoice', 'Trois photos claires du plafond abîmé et la facture du plombier.'),
          b('Only one photo of the sink by text message', 'Seulement une photo du lavabo par SMS.'),
          b('Her signed apartment lease and passport', 'Son bail signé et son passeport.'),
          b('A paper letter sent after five weeks', 'Une lettre papier envoyée après cinq semaines.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Both three clear ceiling photos AND the plumber’s invoice ("ces deux pièces") are mandatory within 5 days by email.', 'Il faut envoyer par courriel sous cinq jours les trois photos du plafond ET la facture du plombier.'),
        },
      ),
      gap(
        P.completeText,
        'Pas besoin d’être à ___ pour une radio du genou. Pour un tiers, une ___ signée est exigée. Envoyez vos photos et la facture pour votre dossier d’___ .',
        [['jeun'], ['procuration'], ['indemnisation']],
        {
          choices: [
            ['jeun', 'dose', 'pied'],
            ['procuration', 'pilule', 'rampe'],
            ['indemnisation', 'imagerie', 'opposition'],
          ],
          explain: b('À jeun (fasting), procuration signée (signed authorization), dossier d’indemnisation (insurance claim).', '« Être à jeun », « procuration signée », « dossier d’indemnisation ».'),
        },
      ),
      ord(
        P.order,
        'Vous devez envoyer trois photos et la facture.',
        {
          tr: b('You must send three photos and the invoice.', 'Vous devez envoyer trois photos et la facture.'),
          extra: ['sans'],
          explain: b('Subject (Vous) + modal (devez) + infinitive (envoyer) + required items.', 'Sujet + verbe devoir + infinitif + pièces demandées.'),
        },
      ),
      conj(
        'envoyer',
        b('Present tense (sending claim documents & receipts)', 'Présent (envoyer des justificatifs par courriel)'),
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
          explain: b('Change -y- to -i- before silent endings (j’envoie, ils envoient), keep -y- for nous envoyons / vous envoyez.', 'Le y devient i devant e muet (j’envoie, ils envoient), mais reste y avec nous et vous.'),
        },
      ),
      dict(
        'Envoyez la facture du plombier sous cinq jours ouvrables.',
        {
          voice: 'm',
          hint: b('Watch "Envoyez" (-yez) and "plombier" (-mb-).', 'Attention à « Envoyez » et au groupe « mb » de « plombier ».'),
        },
      ),
      hear(
        'Synthèse accueil des nouveaux arrivants à Montréal : votre rendez-vous à la clinique communautaire est confirmé jeudi à dix heures, mais pensez à passer d’abord à la banque à neuf heures pour déposer votre bail signé. Sans preuve de compte ouvert, nous ne pourrons pas encore activer votre dossier d’aide au logement.',
        b('Capstone check: In what exact order must the newcomer complete Thursday’s errands, and why?', 'Synthèse : dans quel ordre exact le nouvel arrivant doit-il faire ses démarches jeudi, et pourquoi ?'),
        [
          b('First go to the bank at 9 a.m. with his signed lease, then to the 10 a.m. clinic appointment, so housing aid can be activated.', 'D’abord passer à la banque à 9 h avec son bail signé, puis au rendez-vous de 10 h, afin d’activer l’aide au logement.'),
          b('First go to the clinic at 9 a.m., then to the bank after noon.', 'D’abord aller à la clinique à 9 h, puis à la banque l’après-midi.'),
          b('Skip the bank completely because a signed lease alone activates housing aid.', 'Éviter la banque car le bail signé suffit seul pour l’aide au logement.'),
          b('Go to the clinic on Friday at 10 a.m. without bringing any housing proof.', 'Aller à la clinique vendredi à 10 h sans preuve bancaire.'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('He must go to the bank FIRST at 9:00 a.m. with his signed lease ("passer d’abord à la banque à neuf heures") so proof of an open account can activate his housing aid at his 10:00 a.m. clinic meeting.', 'Il doit passer D’ABORD à la banque à 9 h avec son bail signé avant son rendez-vous de 10 h pour activer l’aide au logement.'),
        },
      ),
    ],
    [
      b('In X-ray or clinic prep, distinguish what IS required (no metal zippers, prescription) from what is NOT (fasting).', 'Distinguez bien ce qui est exigé (sans métal, ordonnance) de ce qui est inutile (être à jeun).'),
      b('Never confuse child vs adult medication doses in pharmacy calls.', 'Séparez rigoureusement la dose enfant de la dose adulte en pharmacie.'),
      b('When collecting items for someone else, check whether a signed "procuration" + own ID is needed.', 'Pour retirer un objet pour un proche, vérifiez s’il faut une procuration signée et sa propre pièce d’identité.'),
      b('Track step sequence ("d’abord à 9 h… puis à 10 h") in multi-errand service voicemails.', 'Repérez l’ordre chronologique (« d’abord… ensuite… ») dans les messages combinant plusieurs démarches.'),
    ],
    [
      ['une procuration', b('written authorization for a third party', 'lettre autorisant un proche à agir pour vous')],
      ['une indemnisation', b('insurance payout / compensation', 'remboursement versé par l’assurance')],
      ['le syndic (de l’immeuble)', b('condo / building management office', 'organisme qui gère les parties communes')],
      ['un chéquier', b('a checkbook', 'carnet de chèques bancaires')],
      ['la pipette (doseuse)', b('oral medicine dropper / syringe', 'outil gradué pour mesurer un sirop d’enfant')],
    ],
  ),
];

export default lessons;
