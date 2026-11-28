import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Clear, compassionate communication is essential in medical, nursing, and clinic settings. Learn how to take an accurate patient history in French, reassure patients before exams or blood draws, and deliver crisp, factual shift handovers.',
    'Une communication claire et rassurante est indispensable à l’hôpital, en clinique ou en cabinet. Apprenez à mener l’anamnèse d’un patient en français, rassurer avant un soin ou un examen et transmettre des consignes précises lors de la relève.',
  ),
  outcomes: [
    b('Take a structured patient history covering symptoms, pain, medication, and allergies', 'Mener l’interrogatoire médical sur les symptômes, douleurs, traitements et allergies'),
    b('Explain blood draws, vitals, and imaging calmly to reduce patient anxiety', 'Expliquer prise de sang, constantes et examens avec calme pour rassurer le patient'),
    b('Interpret clinic instructions such as fasting (« à jeun ») and dosage notes', 'Comprendre et transmettre les consignes comme être à jeun ou la posologie'),
    b('Write and deliver clear, objective nursing shift handovers (« la relève »)', 'Rédiger et présenter des transmissions objectives lors de la relève d’équipe'),
  ],
};

const C = 'bs-healthcare-clinic';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['clinic-patient-intake-history', 'accueil-et-anamnese-du-patient'],
    b('Taking patient history calmly', 'Accueillir le patient et mener l’anamnèse'),
    b('Ask clear questions about symptoms, pain intensity, medical background, and allergies.', 'Poser les bonnes questions sur les symptômes, la douleur, les antécédents et les allergies.'),
    [
      b('Open a consultation or triage intake warmly', 'Accueillir le patient et identifier le motif de consultation'),
      b('Ask about duration, intensity, and radiation of pain', 'Préciser l’ancienneté, l’intensité et la localisation de la douleur'),
      b('Check medical history, current medications, and allergies safely', 'Vérifier antécédents, traitements en cours et allergies'),
    ],
    13,
    [
      card(
        b('Core patient-history questions', 'Questions clés de l’anamnèse'),
        b(
          'During triage or intake (**l’anamnèse**), blend gentle tone with precise medical questions: **Qu’est-ce qui vous amène ?** · **Depuis quand ressentez-vous cette douleur ?** · **Sur une échelle de zéro à dix, à combien l’évaluez-vous ?** · **Suivez-vous un traitement et avez-vous des allergies ?**',
          'Pendant **l’anamnèse**, alliez douceur et précision clinique : **Qu’est-ce qui vous amène ?** · **Depuis quand ressentez-vous cette douleur ?** · **Sur une échelle de zéro à dix, à combien l’évaluez-vous ?** · **Suivez-vous un traitement et avez-vous des allergies ?**',
        ),
        {
          table: {
            head: [b('Focus', 'Thème'), b('Question', 'Question'), b('Key term', 'Mot clé')],
            rows: [
              [b('Reason', 'Motif'), 'Qu’est-ce qui vous amène aujourd’hui ?', b('chief complaint', 'motif de venue')],
              [b('Pain', 'Douleur'), 'La douleur est-elle constante ou par crises ?', b('steady or intermittent', 'continue ou par pics')],
              [b('History', 'Antécédents'), 'Avez-vous des antécédents médicaux ?', b('medical history', 'passé médical')],
              [b('Safety', 'Sécurité'), 'Avez-vous des allergies médicamenteuses ?', b('drug allergies', 'allergies aux médicaments')],
            ],
          },
          ex: [
            ['Ressentez-vous un essoufflement ou des vertiges quand vous marchez ?', 'Do you feel shortness of breath or dizziness when walking?'],
            ['Prenez-vous des médicaments tous les jours, même sans ordonnance ?', 'Do you take any medication every day, even over the counter?'],
          ],
        },
      ),
      tip(
        b('Clear everyday terms alongside clinical names', 'Termes accessibles pour le patient'),
        b(
          'Colleagues talk about *dyspnée* or *céphalées*, yet patients understand **essoufflement** (shortness of breath), **maux de tête**, **nausées**, and **vertiges** (dizziness). Keeping questions plain avoids dangerous misunderstandings.',
          'Entre soignants on emploie parfois *dyspnée* ou *céphalées*, mais avec le patient privilégiez **essoufflement**, **maux de tête**, **nausées** et **vertiges** pour éviter toute erreur de compréhension.',
        ),
      ),
      flash(
        b('Patient intake words', 'Vocabulaire de l’accueil'),
        [
          ['les antécédents', b('medical history', 'maladies ou opérations passées')],
          ['un traitement en cours', b('current medication / treatment', 'médicaments pris actuellement')],
          ['évaluer la douleur', b('to rate pain', 'mesurer l’intensité sur 10')],
          ['un essoufflement', b('shortness of breath', 'difficulté à respirer')],
          ['des vertiges', b('dizziness', 'sensation que tout tourne')],
        ],
      ),
      mc(
        P.best,
        [
          'Suivez-vous un traitement particulier et avez-vous des allergies médicamenteuses ?',
          'Prenez-vous la voiture avec votre docteur ?',
          'Mangez-vous les pilules de votre voisin ?',
          'Vous aimez les médicaments de couleur bleue ?',
        ],
        {
          fr: 'Vous vérifiez la sécurité avant de prescrire ou d’administrer un soin :',
          explain: b('Suivre un traitement and allergies médicamenteuses are the accurate clinical terms.', 'On demande : Suivez-vous un traitement… et avez-vous des allergies médicamenteuses ?'),
        },
      ),
      gap(
        P.complete,
        'Depuis ___ avez-vous de la fièvre et à combien ___ la douleur sur dix ?',
        [['quand'], ['évaluez-vous']],
        {
          choices: [
            ['quand', 'où', 'combien'],
            ['évaluez-vous', 'prenez-vous', 'soignez-vous'],
          ],
          explain: b('Depuis quand = since when; évaluer la douleur sur dix = rate pain out of ten.', 'Depuis quand mesure la durée ; évaluer la douleur donne l’intensité.'),
        },
      ),
      pairs(
        P.match,
        [
          ['l’anamnèse', b('patient history', 'recueil des informations médicales')],
          ['les antécédents', b('medical background', 'passé médical')],
          ['un essoufflement', b('shortness of breath', 'souffle court')],
          ['une ordonnance', b('a prescription', 'document du médecin')],
          ['la posologie', b('dosage instructions', 'dose et fréquence d’un médicament')],
        ],
      ),
      ord(
        P.order,
        'Avez-vous déjà été opéré ou hospitalisé ces dernières années ?',
        {
          tr: 'Have you ever had surgery or been hospitalized in recent years?',
          extra: ['demain', 'sans'],
          explain: b('Standard question for surgical and hospital history.', 'Question classique pour vérifier les antécédents chirurgicaux.'),
        },
      ),
      dlg(
        b('Triage intake at the clinic', 'Accueil aux urgences de la clinique'),
        b('Nurse Camille greets a patient arriving with fever and chest discomfort.', 'L’infirmière Camille accueille un patient qui consulte pour fièvre et gêne thoracique.'),
        [['Camille', 'f'], ['Patient', 'm']],
        [
          [0, 'Bonjour Monsieur, installez-vous. Qu’est-ce qui vous amène aujourd’hui ?', 'Hello Sir, please have a seat. What brings you in today?'],
          [1, 'Bonjour. J’ai de la fièvre depuis hier soir et j’ai mal ici quand je tousse.', 'Hello. I have had a fever since last night and it hurts here when I cough.'],
          [0, {
            options: [
              'D’accord. Sur une échelle de zéro à dix, à combien évaluez-vous cette douleur ?',
              'Ce n’est rien, rentrez chez vous tout de suite.',
              'Pourquoi vous toussez sans téléphone ?',
            ],
            explain: b('Validate the symptom and ask the patient to rate the pain on a 0–10 scale.', 'Notez le symptôme et faites évaluer la douleur sur une échelle de 0 à 10.'),
          }],
          [1, 'Je dirais cinq sur dix. Et je suis un peu essoufflé.', 'I would say five out of ten. And I am a bit short of breath.'],
          [0, {
            options: [
              'Merci. Prenez-vous un traitement tous les jours et avez-vous des allergies connues ?',
              'Parfait, oublions les allergies.',
              'Vous devez courir dans le couloir maintenant.',
            ],
            explain: b('Always check daily medications and known allergies during intake.', 'Vérifiez systématiquement traitement quotidien et allergies connues.'),
          }],
        ],
      ),
      sort(
        b('Sort into Symptoms or Medical history & safety.', 'Classez : symptômes ou antécédents et sécurité.'),
        [b('Symptoms', 'Symptômes'), b('History & safety', 'Antécédents et sécurité')],
        [
          ['des vertiges', 0],
          ['une allergie à la pénicilline', 1],
          ['un essoufflement', 0],
          ['un traitement quotidien', 1],
          ['des nausées depuis ce matin', 0],
          ['une opération en 2022', 1],
        ],
      ),
    ],
    [
      b('Open intake gently with « Qu’est-ce qui vous amène ? » and « Depuis quand… ? »', 'Ouvrez l’anamnèse par « Qu’est-ce qui vous amène ? » et « Depuis quand… ? »'),
      b('Measure discomfort precisely: « Sur une échelle de zéro à dix, à combien évaluez-vous la douleur ? »', 'Mesurez la douleur sur une échelle de zéro à dix.'),
      b('Always check « traitement en cours » and « allergies médicamenteuses ».', 'Vérifiez toujours traitements en cours et allergies.'),
    ],
    [
      ['l’anamnèse', b('patient history taking', 'interrogatoire initial')],
      ['les antécédents', b('medical history', 'passé médical')],
      ['un essoufflement', b('shortness of breath', 'gêne respiratoire')],
      ['des vertiges', b('dizziness', 'perte d’équilibre')],
      ['une allergie', b('an allergy', 'réaction allergique')],
    ],
  ),

  lesson(
    C,
    2,
    ['clinic-reassuring-explaining-tests', 'rassurer-et-expliquer-un-examen'],
    b('Reassuring & explaining medical exams', 'Rassurer le patient et expliquer un examen'),
    b('Walk patients calmly through vitals, blood draws, fasting instructions, and timelines.', 'Expliquer constantes, prise de sang, jeûne et délais avec une attitude rassurante.'),
    [
      b('Explain each physical gesture before performing it', 'Annoncer chaque geste de soin avant de le réaliser'),
      b('Reassure anxious patients before blood draws or tests', 'Apaiser un patient anxieux avant une prise de sang ou un examen'),
      b('Give clear preparation instructions such as « être à jeun »', 'Expliquer les consignes préparatoires comme « être à jeun »'),
    ],
    13,
    [
      card(
        b('Explaining before touching', 'Expliquer chaque geste pour apaiser'),
        b(
          'Saying what you are about to do lowers patient stress right away: **Je vais prendre votre tension artérielle**, **Ce n’est pas douloureux, le gel est juste un peu froid**, **Respirez calmement, la prise de sang ne prend que quelques secondes.**',
          'Annoncer chaque geste avant de l’effectuer rassure aussitôt le patient : **Je vais prendre votre tension artérielle**, **Ce n’est pas douloureux, le gel est juste un peu froid**, **Respirez calmement, la prise de sang ne prend que quelques secondes.**',
        ),
        {
          ex: [
            ['Posez bien votre bras sur l’accoudoir, je vais installer le brassard.', 'Rest your arm comfortably on the armrest, I am going to put the cuff on.'],
            ['Les résultats du laboratoire arriveront d’ici la fin de l’après-midi.', 'The lab results will arrive by the end of the afternoon.'],
          ],
        },
      ),
      culture(
        b('Respect & calm voice in care', 'Voix posée et respect du patient'),
        b(
          'In francophone hospitals and clinics, staff avoid sudden moves and stay on **vous** with adult patients. Simple reassurance like **« Dites-moi si vous avez mal »** or **« Nous prenons le temps qu’il faut »** builds immediate cooperation.',
          'À l’hôpital comme en cabinet, on garde le **vous** avec les patients adultes et on évite les gestes brusques. Des phrases simples comme **« Prévenez-moi si vous sentez la moindre gêne »** ou **« Nous prenons le temps »** créent tout de suite un climat de confiance.',
        ),
      ),
      flash(
        b('Tests & reassurance', 'Examens et réassurance'),
        [
          ['prendre la tension', b('to check blood pressure', 'mesurer la pression artérielle')],
          ['une prise de sang', b('a blood draw / test', 'prélèvement sanguin')],
          ['être à jeun', b('to be fasting', 'ne pas avoir mangé ni bu (hors eau)')],
          ['indolore', b('painless', 'qui ne fait pas mal')],
          ['détendez-vous', b('relax', 'relâchez les muscles')],
        ],
      ),
      doc(
        {
          look: 'label',
          title: b('Laboratoire Saint-Luc — Consignes bilan sanguin', 'Laboratoire Saint-Luc — Consignes bilan sanguin'),
          text: 'Examen prescrit : Glycémie et bilan lipidique\nConsigne impérative : Venir à jeun (aucun aliment ni boisson sucrée depuis 20 h la veille).\nEau plate autorisée en petite quantité.\nPrenez vos médicaments habituels sauf avis contraire du médecin.',
        },
        b('What may the patient consume before this blood test?', 'Que peut consommer le patient avant cette prise de sang ?'),
        [
          b('A small amount of plain water', 'Un peu d’eau plate'),
          b('Coffee with milk and sugar', 'Un café au lait sucré'),
          b('Orange juice and toast', 'Un jus d’orange et une tartine'),
          b('Nothing at all, not even water', 'Rien du tout, pas même de l’eau'),
        ],
        {
          explain: b('The instruction reads « Eau plate autorisée en petite quantité ».', 'La fiche précise « Eau plate autorisée en petite quantité ».'),
        },
      ),
      mc(
        P.best,
        [
          'Ne vous inquiétez pas, cela va aller très vite : détendez votre bras et respirez tranquillement.',
          'Ne bougez pas ou ça va faire très mal !',
          'Je n’aime pas faire de prise de sang moi non plus.',
          'Fermez les yeux pendant deux heures.',
        ],
        {
          fr: 'Un patient appréhende la prise de sang :',
          explain: b('Calm, brief guidance on breathing and relaxing the arm reduces anxiety.', 'Une consigne calme sur la respiration et le bras détendu apaise le patient.'),
        },
      ),
      gap(
        P.complete,
        'Pour cette prise de ___, il est nécessaire d’être à ___ depuis minuit.',
        [['sang'], ['jeun']],
        {
          choices: [
            ['sang', 'tension', 'fièvre'],
            ['jeun', 'l’heure', 'l’abri'],
          ],
          explain: b('Une prise de sang (blood draw) often requires being à jeun (fasting).', 'La prise de sang demande souvent d’être à jeun.'),
        },
      ),
      ord(
        P.order,
        'Je vais simplement vérifier votre température et votre tension artérielle.',
        {
          tr: 'I am simply going to check your temperature and blood pressure.',
          extra: ['jamais', 'ordonnance'],
          explain: b('Simplement reassures the patient that the check is routine.', 'L’adverbe simplement souligne que le geste est courant et bénin.'),
        },
      ),
      conj(
        'prendre',
        b('present tense', 'présent'),
        [
          ['je', 'prends'],
          ['tu', 'prends'],
          ['il / elle', 'prend'],
          ['nous', 'prenons'],
          ['vous', 'prenez'],
          ['ils / elles', 'prennent'],
        ],
        {
          given: [0, 3],
          explain: b('Double -nn- in ils/elles prennent, single -n- in nous prenons / vous prenez.', 'Double -nn- à la 3e personne du pluriel : prennent.'),
        },
      ),
    ],
    [
      b('Narrate your actions calmly beforehand: « Je vais poser le brassard / prendre votre tension. »', 'Annoncez chaque geste avant de le faire pour rassurer le patient.'),
      b('« Être à jeun » means no food or caloric drinks—check whether plain water is allowed.', '« Être à jeun » interdit nourriture et boissons sucrées (vérifiez pour l’eau plate).'),
      b('Give clear timing for results: « Les résultats seront disponibles cet après-midi. »', 'Indiquez toujours quand les résultats seront connus.'),
    ],
    [
      ['prendre la tension', b('to check blood pressure', 'mesurer la pression')],
      ['une prise de sang', b('a blood test / draw', 'prélèvement veineux')],
      ['être à jeun', b('to fast', 'ne pas avoir mangé')],
      ['indolore', b('painless', 'sans douleur')],
      ['le brassard', b('blood pressure cuff', 'bande gonflable au bras')],
    ],
  ),

  lesson(
    C,
    3,
    ['clinic-shift-handover-notes', 'releve-infirmiere-et-transmissions'],
    b('Shift handovers & clinical notes', 'Assurer la relève et rédiger les transmissions'),
    b('Summarize vital signs, treatments given, and points to monitor for the next shift.', 'Résumer constantes, soins effectués et points de vigilance pour l’équipe suivante.'),
    [
      b('Report vital signs and clinical changes accurately', 'Rapporter les constantes vitales et l’évolution du patient'),
      b('Keep handovers factual, concise, and free of guesswork', 'Rédiger des transmissions factuelles, brèves et précises'),
      b('Flag clear watch-outs for the incoming shift', 'Signaler clairement les éléments à surveiller à l’équipe suivante'),
    ],
    13,
    [
      card(
        b('Clear shift handovers (« la relève »)', 'Des transmissions claires à la relève'),
        b(
          'At shift change (**la relève**), incoming staff need fast, reliable facts (**les transmissions**): identity and room, **les constantes** (blood pressure, temperature, saturation), pain level and response to care (**douleur soulagée après traitement**), and **ce qu’il faut surveiller**.',
          'Lors de **la relève**, l’équipe suivante attend des faits précis (**les transmissions**) : chambre et identité, **les constantes** (tension, température, saturation), niveau de douleur et effet du soin (**douleur soulagée après traitement**), puis **les points à surveiller**.',
        ),
        {
          ex: [
            ['Les constantes sont stables et le patient est apyrétique ce soir.', 'Vital signs are stable and the patient has no fever tonight.'],
            ['À surveiller cette nuit : reprise de la fièvre et débit de la perfusion.', 'To monitor tonight: any return of fever and the IV drip rate.'],
          ],
        },
      ),
      trap(
        b('Facts over vague impressions', 'Des faits précis plutôt que des impressions'),
        b(
          'Never write vague impressions like *« Le patient va un peu bizarrement »* in clinical notes. Stick to measurable observations: **« Tension 12/8, température 37,3 °C, pansement sec et propre, bonne tolérance alimentaire. »**',
          'Évitez les impressions floues comme *« Le patient semble bizarre »*. Notez uniquement des faits observables et chiffrés : **« Tension 12/8, température 37,3 °C, pansement sec et propre, reprise alimentaire bien tolérée. »**',
        ),
      ),
      flash(
        b('Shift handover words', 'Mots de la relève'),
        [
          ['la relève', b('shift handover', 'passage de service entre équipes')],
          ['les constantes', b('vital signs', 'tension, pouls, température, saturation')],
          ['apyrétique', b('afebrile / fever-free', 'sans fièvre')],
          ['soulager la douleur', b('to relieve pain', 'diminuer la douleur')],
          ['une perfusion', b('an IV drip', 'administration lente par veine')],
        ],
      ),
      doc(
        {
          look: 'notice',
          title: b('Transmissions — Chambre 214 (M. Durand)', 'Transmissions — Chambre 214 (M. Durand)'),
          text: '19 h 30 — Équipe après-midi\nConstantes stables : TA 13/7, T° 37,1 °C, SpO2 98 %.\nDouleur passée de 6/10 à 2/10 après antalgique administré à 17 h.\nPansement abdominal propre, pas de saignement.\nÀ surveiller : miction avant minuit et température à 22 h.',
        },
        b('What should the night team check at 10 p.m.?', 'Que doit vérifier l’équipe de nuit à 22 h ?'),
        [
          b('The patient’s temperature', 'La température du patient'),
          b('Changing the hospital room', 'Un changement de chambre'),
          b('Removing the IV line immediately', 'Le retrait immédiat de toute perfusion'),
          b('Discharging the patient tonight', 'La sortie du patient ce soir'),
        ],
        {
          explain: b('The final line reads « À surveiller : miction avant minuit et température à 22 h ».', 'La dernière ligne indique : « À surveiller : … et température à 22 h ».'),
        },
      ),
      mc(
        P.best,
        [
          'Les constantes sont stables depuis ce matin et le patient est apyrétique.',
          'Tout va très bien mais je n’ai rien mesuré.',
          'Le patient mange beaucoup de pansements.',
          'La chambre a beaucoup de fièvre ce soir.',
        ],
        {
          fr: 'Vous résumez un état rassurant pendant la relève :',
          explain: b('Les constantes sont stables and apyrétique (fever-free) are exact clinical terms.', 'Constantes stables et apyrétique résument avec précision un état sans fièvre.'),
        },
      ),
      pairs(
        P.match,
        [
          ['la relève', b('shift handover', 'passage d’équipe')],
          ['les constantes', b('vital signs', 'mesures de base')],
          ['apyrétique', b('without fever', 'température normale')],
          ['un antalgique', b('a painkiller', 'médicament contre la douleur')],
          ['un pansement', b('a dressing / bandage', 'protection d’une plaie')],
        ],
      ),
      gap(
        P.complete,
        'Lors de la ___, signalez que la douleur est ___ et que la perfusion passe bien.',
        [['relève'], ['soulagée']],
        {
          choices: [
            ['relève', 'visite', 'pause'],
            ['soulagée', 'augmentée', 'oubliée'],
          ],
          explain: b('relève = handover; douleur soulagée = pain relieved.', 'Lors de la relève, on signale que la douleur est soulagée.'),
        },
      ),
      dlg(
        b('Evening handover in Room 108', 'Relève du soir — Chambre 108'),
        b('Nurse Claire hands over Room 108 to incoming night nurse Karim.', 'L’infirmière Claire passe les consignes de la chambre 108 à Karim, infirmier de nuit.'),
        [['Claire', 'f'], ['Karim', 'm2']],
        [
          [0, 'Pour la 108, Madame Petit est calme. Ses constantes sont stables et sa température est revenue à 37,2 °C.', 'For room 108, Mrs. Petit is calm. Her vitals are stable and her temperature is back down to 37.2°C.'],
          [1, {
            options: [
              'Parfait. Comment est sa douleur ce soir après le traitement ?',
              'D’accord, donc elle quitte l’hôpital à minuit ?',
              'Elle a pris le train de 18 heures ?',
            ],
            explain: b('Ask directly about pain response after treatment.', 'Demandez précisément l’évolution de la douleur après le traitement.'),
          }],
          [0, 'Très bien soulagée, elle est passée à 1 sur 10. La perfusion passe sans souci.', 'Very well relieved, she is down to 1 out of 10. The IV drip is running smoothly.'],
          [1, {
            options: [
              'C’est noté. Je surveillerai la perfusion et la température vers minuit.',
              'Très bien, je ne note rien du tout.',
              'D’accord, je vais éteindre l’appareil maintenant.',
            ],
            explain: b('Confirm what you will monitor during the night shift.', 'Confirmez clairement les éléments que vous surveillerez durant la nuit.'),
          }],
        ],
      ),
      write(
        b('Write a nursing shift handover note', 'Rédigez une transmission infirmière'),
        b('Write a brief, factual handover note (45–80 words) covering: room number, vital signs, pain level after medication, dressing or IV status, and one item to monitor tonight.', 'Rédigez une transmission factuelle (45–80 mots) indiquant : numéro de chambre, constantes, évolution de la douleur après traitement, état du pansement ou de la perfusion et un point à surveiller cette nuit.'),
        45,
        80,
        [
          b('Include room number and factual vital signs', 'Indiquer la chambre et des constantes chiffrées'),
          b('Mention pain evolution and treatment effect', 'Préciser l’évolution de la douleur après traitement'),
          b('State clearly what the next shift must monitor', 'Préciser le point de vigilance pour la suite'),
        ],
        'Chambre 112 — Monsieur Garnier. Constantes stables à 20 h : tension 12/7, température 37,1 °C, saturation 98 %. Douleur soulagée à 2/10 après l’antalgique de 18 h. Le pansement reste propre et sec, et la perfusion passe bien. À surveiller cette nuit : reprise éventuelle de la fièvre et hydratation.',
        { phrases: ['Constantes stables :', 'Douleur soulagée à…', 'À surveiller cette nuit :'] },
      ),
    ],
    [
      b('Deliver shift handovers (« la relève ») in a clear order: identity, vitals, pain/care, watch-outs.', 'Structurez la relève : identité, constantes, douleur/soins, surveillance.'),
      b('Stick to measurable facts (« tension 12/7 », « apyrétique ») instead of vague adjectives.', 'Privilégiez des faits mesurables aux impressions subjectives.'),
      b('Key clinical words: « constants », « apyrétique », « antalgique », « perfusion ».', 'Retenez « constantes », « apyrétique », « antalgique » et « perfusion ».'),
    ],
    [
      ['la relève', b('shift handover', 'passage de service')],
      ['les constantes', b('vital signs', 'paramètres vitaux')],
      ['apyrétique', b('fever-free', 'sans fièvre')],
      ['une perfusion', b('an IV drip', 'perfusion intraveineuse')],
      ['un pansement', b('a dressing', 'pansement sur plaie')],
    ],
  ),
];

export default lessons;
