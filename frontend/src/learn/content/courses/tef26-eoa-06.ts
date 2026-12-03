import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Prepare for TEF Expression Orale Section A (B1) on summer camps, childcare agencies, and local home services. Learn to ask ~10 precise, reassuring formal questions by phone covering supervision ratios, severe food allergies, first-aid certifications, safety protocols, emergency contacts, and rates.',
    'Préparez l’expression orale section A du TEF (niveau B1) sur les colonies de vacances, camps de jour, gardes d’enfants et services locaux. Apprenez à poser environ 10 questions précises et variées au téléphone sur le taux d’encadrement, les allergies alimentaires, les premiers secours, les règles de sécurité, les contacts d’urgence et les tarifs.',
  ),
  outcomes: [
    b('Ask clear B1 questions on child-to-staff ratios and qualified activity supervision', 'Interroger avec précision sur le taux d’encadrement et les diplômes de l’équipe'),
    b('Probe severe food-allergy protocols, medication administration, and first-aid readiness', 'Vérifier les protocoles d’allergies alimentaires, la gestion des médicaments et le secourisme'),
    b('Verify water/trip safety rules, background checks, backup caregivers, and emergency numbers', 'Vérifier sécurité des sorties, vérification des antécédents, remplacements et numéros d’urgence'),
    b('Check pricing, sibling/tax-credit discounts, extended hours, and registration steps smoothly', 'Vérifier tarifs, réductions familiales, service de garde prolongée et inscription avec aisance'),
  ],
};

const DOC_AD_CAMP_JOUR_LAVAL: Doc = {
  look: 'ad',
  title: b('Petite annonce : Camp de jour scientifique - Laval', 'Petite annonce : Camp de jour scientifique - Laval'),
  text: 'CAMP DE JOUR SCIENTIFIQUE ET NATURE - Parc de Laval.\nExpériences ludiques, plein air et jeux d’eau pour les 6 à 11 ans.\nSemaines thématiques organisées en juillet et août.\nAppelez la direction pour toute demande de renseignements.',
};

const DOC_AD_GARDE_LYON: Doc = {
  look: 'ad',
  title: b('Petite annonce : Garde d’enfants bilingue - Lyon', 'Petite annonce : Garde d’enfants bilingue - Lyon'),
  text: 'AGENCE PETIT PAS - Garde d’enfants bilingue à domicile (Lyon).\nSorties d’école, aide aux devoirs et ateliers créatifs (4 à 10 ans).\nIntervenants sélectionnés avec soin.\nContactez notre agence pour organiser un premier échange.',
};

const DOC_AD_COLO_ANNECY: Doc = {
  look: 'ad',
  title: b('Petite annonce : Colonie au bord du lac d’Annecy', 'Petite annonce : Colonie au bord du lac d’Annecy'),
  text: 'COLONIE D’ÉTÉ AU LAC D’ANNECY - Séjour de 8 jours (9-13 ans).\nVoile, randonnée en montagne et veillées conviviales en chalet.\nEncadrement assuré par une équipe dynamique.\nAppelez le secrétariat pour préparer l’inscription.',
};

const DOC_AD_SERVICE_SENIORS: Doc = {
  look: 'ad',
  title: b('Petite annonce : Aide à domicile - Entraide Québec', 'Petite annonce : Aide à domicile - Entraide Québec'),
  text: 'ENTRAIDE QUÉBEC - Aide à domicile et accompagnement local.\nCourses, préparation des repas, compagnie et petits travaux ménagers.\nServices destinés aux aînés et aux familles débordées.\nAppelez pour obtenir une estimation gratuite.',
};

const DOC_EXAM_CENTRE_TOULOUSE: Doc = {
  look: 'ad',
  title: b('Annonce type TEF : Centre de loisirs Les Écureuils - Toulouse', 'Annonce type TEF : Centre de loisirs Les Écureuils - Toulouse'),
  text: 'CENTRE DE LOISIRS LES ÉCUREUILS - Accueil de loisirs à Toulouse.\nPour les enfants de 5 à 12 ans le mercredi et pendant les vacances.\nActivités sportives, ateliers cuisine et sorties culturelles.\nInscriptions ouvertes dès maintenant par téléphone.',
};

const C = 'tef26-eoa-06';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eoa-06-l1-supervision-ratios-camp-fees', 'tef26-eoa-06-l1-encadrement-et-tarifs-camp'],
    b('Supervision ratios, staff training & camp schedules', 'Taux d’encadrement, diplômes et horaires'),
    b('Open B1 calls to summer camps and childcare providers, asking clearly about staff-to-child ratios, diplomas, and extended care hours.', 'Ouvrir un appel B1 auprès d’un camp ou centre d’accueil en vérifiant taux d’encadrement, diplômes de l’équipe et horaires élargis.'),
    [
      b('Understand TEF Section A B1 priorities for childcare, camp, and local service calls', 'Comprendre les priorités B1 en section A pour garde d’enfants, colonies et services locaux'),
      b('Ask precisely about adult-to-child ratios (taux d’encadrement) and first-aid diplomas', 'Demander avec précision le taux d’encadrement et les diplômes de secourisme'),
      b('Check exact hours, extended morning/evening care (service de garde), and sibling fees', 'Vérifier horaires exacts, garde prolongée matin/soir et tarifs dégressifs'),
    ],
    12,
    [
      exam(
        b('TEF EO Section A (B1): Childcare, Camps & Safety Calls', 'TEF EO Section A (B1) : garde d’enfants, colonies et sécurité'),
        b(
          'Calling a camp director or childcare agency in **TEF Section A** demands **precision and calm parental/client clarity** at **B1**. Across **5 minutes**, ask ~**10 varied formal questions** covering **supervision ratios**, **staff qualifications**, **food allergies**, **safety & outings**, **emergency contact procedures**, **extended hours**, and **fees/discounts**.',
          'Appeler une direction de colonie ou une agence d’aide à domicile en **section A du TEF** exige **précision et calme au niveau B1**. En **5 minutes**, posez environ **10 questions variées** sur : **taux d’encadrement**, **qualifications de l’équipe**, **allergies alimentaires**, **sécurité des sorties**, **contacts d’urgence**, **horaires élargis** et **tarifs**.',
        ),
      ),
      card(
        b('Essential B1 stems for supervision & staff qualifications', 'Tournures B1 pour vérifier encadrement et diplômes'),
        b(
          'Avoid vague questions like *Il y a beaucoup d’adultes ?* Use exact B1 phrasing covering ratios, age splits, and first-aid certificates:',
          'Évitez les formules vagues comme *Il y a beaucoup d’adultes ?*. Utilisez un vocabulaire exact sur l’encadrement, les groupes d’âge et le secourisme :',
        ),
        {
          ex: [
            ['Quel est le taux d’encadrement prévu, notamment pour les enfants de six ou sept ans ?', b('What is the planned supervision ratio, especially for six- or seven-year-old children?', 'Demande le ratio précis par tranche d’âge.')],
            ['Les animateurs détiennent-ils tous une formation aux premiers secours à jour ?', b('Do all camp counselors hold up-to-date first-aid training?', 'Vérifie la qualification secourisme avec inversion.')],
            ['Proposez-vous un service de garde prolongée le matin et en fin d’après-midi ?', b('Do you offer extended care in the morning and late afternoon?', 'Vérifie les plages avant et après le camp.')],
          ],
        },
      ),
      flash(
        b('Childcare & camp supervision vocabulary', 'Vocabulaire clé de l’encadrement et des camps'),
        [
          ['le taux d’encadrement', b('the child-to-staff ratio', 'nombre d’enfants confiés à chaque animateur')],
          ['les premiers secours', b('first aid', 'gestes d’urgence pratiqués avant l’arrivée du médecin')],
          ['un animateur diplômé', b('a certified counselor / activity leader', 'professionnel titulaire d’un brevet d’animation')],
          ['le service de garde', b('extended before/after-camp care (Canada)', 'accueil tôt le matin et tard le soir pour les parents')],
          ['un tarif dégressif', b('a sliding-scale / sibling discount rate', 'réduction appliquée dès le deuxième enfant ou plusieurs semaines')],
          ['par tranche d’âge', b('by age group', 'répartition séparée entre les plus jeunes et les plus grands')],
        ],
      ),
      doc(
        DOC_AD_CAMP_JOUR_LAVAL,
        b('Inspect this Laval summer day camp ad. Which two questions target crucial MISSING supervision & practical facts?', 'Analysez cette annonce de camp de jour à Laval. Quelles deux questions visent des données absentes essentielles ?'),
        [
          b('What is the supervision ratio by age group, and what are the camp hours including extended daycare?', 'Quel est le taux d’encadrement par tranche d’âge et quels sont les horaires incluant le service de garde ?'),
          b('Are activities aimed at 6-to-11-year-olds with outdoor water games?', 'Les activités s’adressent-elles aux six à onze ans avec des jeux d’eau ?'),
          b('Does the camp take place in July and August at Laval Park?', 'Le camp a-t-il lieu en juillet et août au parc de Laval ?'),
          b('Should parents call management for more information?', 'Les parents doivent-ils appeler la direction pour plus d’infos ?'),
        ],
        {
          timer: 35,
          explain: b('6-11 age span, water games, July/August, and Laval Park are already printed; supervision ratio, exact hours/extended care, price, and allergies are missing!', 'Tranche d’âge, jeux d’eau, juillet-août et parc de Laval sont déjà précisés ; encadrement, horaires et service de garde manquent.'),
        },
      ),
      hear(
        'Nous accueillons les enfants dès sept heures trente le matin et jusqu’à dix-huit heures le soir grâce au service de garde inclus. Chaque groupe de huit enfants est suivi par un animateur diplômé.',
        b('What supervision ratio and daily hours did the camp director confirm?', 'Quel encadrement et quels horaires le directeur vient-il de confirmer ?'),
        [
          b('1 certified counselor for 8 children, open 7:30 a.m. to 6:00 p.m. with extended care included', 'Un animateur diplômé pour huit enfants, accueil inclus de sept heures trente à dix-huit heures'),
          b('1 counselor for 18 children, closing strictly at four p.m.', 'Un animateur pour dix-huit enfants avec fermeture stricte à seize heures'),
          b('Extended care costs extra between seven thirty and six p.m.', 'Le service de garde est payant en supplément entre sept heures trente et dix-huit heures'),
          b('Only groups of six-year-olds have a certified counselor present', 'Seuls les groupes de six ans bénéficient d’un animateur diplômé'),
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('Catch « sept heures trente… jusqu’à dix-huit heures… inclus » and « groupe de huit enfants… par un animateur diplômé ».', 'Repérez les horaires inclus (7 h 30 à 18 h) et le ratio d’un animateur pour huit enfants.'),
        },
      ),
      mc(
        P.best,
        [
          b('Allô, bonjour Monsieur ! Je vous appelle au sujet du camp scientifique de Laval. Pourriez-vous me préciser quel est le taux d’encadrement selon l’âge et quels sont les horaires du camp ?', 'Allô, bonjour Monsieur ! Je vous appelle au sujet du camp scientifique de Laval. Pourriez-vous me préciser quel est le taux d’encadrement selon l’âge et quels sont les horaires du camp ?'),
          b('Salut ! C’est bien pour les six à onze ans avec des jeux d’eau ?', 'Salut ! C’est bien pour les six à onze ans avec des jeux d’eau ?'),
          b('Allô ! Combien vous prenez par semaine pour garder mon fils ?', 'Allô ! Combien vous prenez par semaine pour garder mon fils ?'),
          b('Pourriez-vous me dire quel est-il le taux d’encadrement dans votre parc ?', 'Pourriez-vous me dire quel est-il le taux d’encadrement dans votre parc ?'),
        ],
        {
          fr: 'Quelle phrase ouvre l’appel auprès d’un camp avec la meilleure précision et politesse B1 ?',
          explain: b('Polite vous greeting + clear topic + « Pourriez-vous me préciser… » probing missing ratio and camp hours.', 'Accueil poli au vouvoiement, précision du camp et demande B1 claire sur encadrement et horaires.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Quel est le taux d’encadrement ?', b('What is the supervision ratio?', 'Demande combien d’enfants sont confiés à chaque adulte.')],
          ['Par tranche d’âge', b('By age bracket / group', 'Sépare les activités selon l’âge des enfants.')],
          ['Les gestes de premiers secours', b('First-aid procedures', 'Formation indispensable en cas de chute ou malaise.')],
          ['Un tarif dégressif fratrie', b('A sibling discount rate', 'Prix réduit à partir du deuxième enfant inscrit.')],
          ['Des horaires élargis', b('Extended morning/evening hours', 'Accueil tôt ou tard adapté aux parents qui travaillent.')],
        ],
      ),
      gap(
        P.completeText,
        'Quel est le ___ d’encadrement pour les plus jeunes ? Et les animateurs ___ -ils tous d’une formation aux ___ secours ?',
        [['taux'], ['disposent'], ['premiers']],
        {
          choices: [
            ['taux', 'tarif', 'nombre'],
            ['disposent', 'dispose', 'proposent'],
            ['premiers', 'nouveaux', 'grands'],
          ],
          explain: b('Standard safety terms: « taux d’encadrement », plural inversion « les animateurs disposent-ils », and « premiers secours ».', 'Termes exacts : taux d’encadrement, les animateurs disposent-ils (pluriel), premiers secours.'),
        },
      ),
      ord(
        P.order,
        'Les animateurs détiennent-ils tous une formation aux premiers secours ?',
        {
          tr: b('Do all the activity leaders hold first-aid training?', 'Les animateurs détiennent-ils tous une formation aux premiers secours ?'),
          extra: ['est-ce'],
          explain: b('Plural subject « Les animateurs » + inversion « détiennent-ils tous » + « une formation aux premiers secours ? ».', 'Inversion avec sujet nominal pluriel : Les animateurs + détiennent-ils tous + une formation…'),
        },
      ),
      conj(
        'encadrer',
        b('Present tense (supervising children or groups safely)', 'Présent (encadrer un groupe, veiller sur les enfants)'),
        [
          ['j’', 'encadre'],
          ['tu', 'encadres'],
          ['il / elle', 'encadre'],
          ['nous', 'encadrons'],
          ['vous', 'encadrez'],
          ['ils / elles', 'encadrent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: « Combien d’animateurs encadrent les sorties à la piscine ? ».', 'Verbe régulier en -er très utile à l’oral : « Combien de personnes encadrent ce groupe ? ».'),
        },
      ),
      say(
        'Pourriez-vous me préciser quel est le taux d’encadrement par tranche d’âge et si tous les animateurs sont formés aux premiers secours ?',
        b('Could you specify what the supervision ratio is by age group and whether all counselors are trained in first aid?', 'Pourriez-vous me préciser quel est le taux d’encadrement par tranche d’âge et si tous les animateurs sont formés aux premiers secours ?'),
        { tip: b('Keep a steady, reassuring parental tone across « taux d’encadrement par tranche d’âge ».', 'Articulez posément « taux d’encadrement par tranche d’âge » sur un ton calme et constructif.') },
      ),
    ],
    [
      b('Always verify child-to-staff ratio (« taux d’encadrement »), age grouping, and up-to-date first-aid certifications.', 'Vérifiez toujours taux d’encadrement, séparation par âge et formation aux premiers secours.'),
      b('Check whether extended morning/evening care (« service de garde ») is included or charged per hour.', 'Demandez si la garde prolongée matin et soir est comprise ou facturée à l’heure.'),
      b('Ask about sibling discounts (« tarif dégressif ») and weekly vs multi-week pricing politely.', 'Renseignez-vous poliment sur les tarifs dégressifs pour plusieurs semaines ou plusieurs enfants.'),
    ],
    [
      ['le taux d’encadrement', b('supervision ratio', 'nombre d’enfants encadrés par un même adulte')],
      ['les premiers secours', b('first aid', 'soins d’urgence immédiats')],
      ['un tarif dégressif', b('a reduced/tiered rate', 'prix plus bas quand on inscrit plusieurs semaines ou enfants')],
      ['encadrer un groupe', b('to supervise a group', 'accompagner et veiller à la sécurité des enfants')],
      ['par tranche d’âge', b('by age bracket', 'classé selon l’âge des participants')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eoa-06-l2-allergies-safety-emergency-contacts', 'tef26-eoa-06-l2-allergies-securite-urgences'],
    b('Allergies, safety protocols & emergency contacts', 'Allergies, règles de sécurité et contacts d’urgence'),
    b('Learn exact B1 French to probe severe food allergies, medication plans, background checks, and emergency contact procedures calmly.', 'Poser des questions B1 précises sur allergies alimentaires sévères, médicaments, vérification des intervenants et procédure d’urgence.'),
    [
      b('Avoid sounding anxious or accusing; ask safety and allergy questions calmly and constructively', 'Éviter un ton inquiet ou accusateur ; interroger calmement sur sécurité et allergies'),
      b('Probe food-allergy protocols, auto-injectors, water/trip rules, and background checks accurately', 'Vérifier protocole d’allergie, trousse d’urgence, règles des sorties et contrôle du personnel'),
      b('Master « Comment gérez-vous… ? » and « Qui faut-il contacter… ? » cleanly in B1 calls', 'Maîtriser « Comment gérez-vous… ? » et « Qui faut-il contacter… ? » avec aisance'),
    ],
    12,
    [
      trap(
        b('B1 Safety-Call Trap: Anxious Fragments vs Structured Protocols', 'Piège B1 : phrases paniquées au lieu de questions de protocole'),
        b(
          'When asking about child safety or allergies, avoid emotional fragments like *Et s’il mange des noix, il va mourir ?!*. Use calm, authoritative **protocol language**: **Comment gérez-vous les allergies alimentaires sévères ?**, **Les intervenants sont-ils autorisés à administrer un auto-injecteur en cas de crise ?**, and **Quelle est la procédure d’alerte auprès des parents ?**',
          'Pour la sécurité ou les allergies, évitez les formules affolées (*Et s’il mange des noix, que faites-vous ?!*). Adoptez un vocabulaire calme de **protocole** : **Comment gérez-vous les allergies alimentaires sévères ?**, **L’équipe sait-elle administrer un traitement d’urgence ?**, et **Quelle est votre procédure de contact en cas d’incident ?**',
        ),
      ),
      tip(
        b('Four crucial safety & health checks on childcare/camp calls', 'Quatre questions sécurité indispensables en appel B1'),
        b(
          'Cover these four essentials smoothly: **1. Allergies**: *Comment gérez-vous les allergies alimentaires et les régimes médicaux ?* **2. Vetting**: *Les intervenants présentent-ils un casier judiciaire vierge vérifié ?* **3. Outings**: *Quelles mesures de sécurité encadrent les sorties ou les activités aquatiques ?* **4. Emergency**: *Qui prévient les parents et quel hôpital ou médecin intervient en cas d’urgence ?*',
          'Vérifiez ces quatre points avec assurance : **1. Allergies** : *Comment gérez-vous les allergies alimentaires et les traitements médicaux ?* **2. Vérification** : *Comment sélectionnez-vous et contrôlez-vous les intervenants ?* **3. Sorties** : *Quelles règles encadrent les activités aquatiques et les trajets ?* **4. Urgences** : *Quelle est votre procédure de contact et d’urgence médicale ?*',
        ),
      ),
      flash(
        b('Allergies, safety & emergency vocabulary', 'Allergies, sécurité et protocole d’urgence'),
        [
          ['une allergie alimentaire', b('a food allergy', 'réaction médicale à un aliment comme les arachides ou le lait')],
          ['un protocole d’accueil', b('an individualized medical care plan', 'consignes écrites pour gérer allergie ou asthme')],
          ['la vérification des antécédents', b('background / criminal-record check', 'contrôle officiel garantissant l’absence de condamnation')],
          ['un numéro d’astreinte', b('an emergency / on-call phone line', 'ligne téléphonique joignable à tout moment')],
          ['en cas d’incident', b('in case of an incident / accident', 'si un enfant se blesse ou tombe malade')],
          ['un auto-injecteur', b('an epinephrine auto-injector (EpiPen)', 'stylo d’urgence contre les réactions allergiques graves')],
        ],
      ),
      doc(
        DOC_AD_GARDE_LYON,
        b('Read this Lyon bilingual childcare agency ad. Which missing safety & reliability details must parents ask?', 'Lisez cette annonce de garde d’enfants à Lyon. Quelles questions de sécurité et fiabilité manquent ?'),
        [
          b('Background check details, first-aid training, backup if the nanny is sick, and emergency/school-pickup rules', 'Contrôle des antécédents, formation secourisme, remplacement en cas de maladie et règles de sortie d’école'),
          b('What age range of children the agency serves and which city it operates in', 'La tranche d’âge des enfants accueillis et la ville d’activité'),
          b('Whether duties include school pickup, homework help, and creative workshops', 'Si la garde comprend sorties d’école, aide aux devoirs et ateliers créatifs'),
          b('Whether parents should contact the agency for an initial discussion', 'S’il faut contacter l’agence pour un premier échange'),
        ],
        {
          timer: 35,
          explain: b('4-10 age span, Lyon, school pickup/homework/crafts, and initial contact are printed; background vetting, first-aid, sick backup, insurance, and fees are missing!', 'Tranche d’âge, Lyon, tâches et premier échange sont déjà écrits ; vérifications de sécurité, remplacement et urgence manquent.'),
        },
      ),
      hear(
        'Tous nos intervenants présentent un extrait de casier judiciaire vierge ainsi qu’un certificat de secourisme pédiatrique, et en cas d’absence d’un salarié, notre agence assure un remplacement garanti dans les deux heures.',
        b('What two guarantees did the childcare agency manager just give?', 'Quelles deux garanties la responsable d’agence vient-elle de donner ?'),
        [
          b('Clean background check + pediatric first-aid certificate for all staff, plus guaranteed replacement within 2 hours', 'Casier judiciaire vierge et secourisme pédiatrique pour tous, plus remplacement garanti en deux heures'),
          b('Only pediatric nurses are hired, with replacements taking up to two days', 'Uniquement des infirmières embauchées avec remplacement sous deux jours'),
          b('Background checks are optional if the nanny speaks two languages', 'Le casier judiciaire est facultatif si l’intervenant est bilingue'),
          b('Parents must find their own replacement whenever a caregiver falls ill', 'Les parents doivent trouver eux-mêmes un remplaçant en cas d’absence'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Catch « extrait de casier judiciaire vierge », « certificat de secourisme pédiatrique », and « remplacement garanti dans les deux heures ».', 'Repérez les trois repères : casier vierge, secourisme pédiatrique et remplacement en deux heures.'),
        },
      ),
      mc(
        P.best,
        [
          b('Comment gérez-vous les allergies alimentaires sévères, et les animateurs sont-ils autorisés à administrer un traitement d’urgence sur ordonnance ?', 'Comment gérez-vous les allergies alimentaires sévères, et les animateurs sont-ils autorisés à administrer un traitement d’urgence sur ordonnance ?'),
          b('Est-ce que tu sais faire une piqûre si mon enfant gonfle ?', 'Est-ce que tu sais faire une piqûre si mon enfant gonfle ?'),
          b('Vous interdisez tous les aliments ou il faut apporter son repas ?', 'Vous interdisez tous les aliments ou il faut apporter son repas ?'),
          b('Pourriez-vous me dire comment gérez-vous-les les allergies graves ?', 'Pourriez-vous me dire comment gérez-vous-les les allergies graves ?'),
        ],
        {
          fr: 'Quelle question B1 aborde les allergies graves et médicaments d’urgence avec le plus grand sérieux ?',
          explain: b('Calm protocol phrasing (« Comment gérez-vous… », « administrer un traitement d’urgence sur ordonnance ») with clean inversion.', 'Vocabulaire précis et calme (« allergies alimentaires sévères », « traitement d’urgence sur ordonnance »).'),
        },
      ),
      sort(
        b('Sort each expression: Calm B1 Safety Protocol Question vs Blunt / Faulty Question.', 'Classez chaque phrase : Question protocole B1 calme ou Formulation maladroite.'),
        [b('Calm B1 protocol question', 'Question protocole B1 calme'), b('Blunt or faulty phrasing', 'Formulation à éviter')],
        [
          ['Quelle est votre procédure de contact auprès des parents en cas d’urgence ?', 0],
          ['Si la baby-sitter est malade, tu me laisses sans personne ?', 1],
          ['Les intervenants utilisent-ils leur véhicule personnel ou les transports en commun ?', 0],
          ['J’aimerais savoir avez-vous une assurance si mon fils casse quelque chose ?', 1],
          ['Comment s’assure-t-on qu’un enfant ne quitte jamais le parc sans autorisation ?', 0],
          ['Vous vérifiez vraiment vos employés ou vous prenez n’importe qui ?', 1],
        ],
      ),
      gap(
        P.completeText,
        'Comment ___ les allergies alimentaires sévères ? Et quelle est votre ___ de contact auprès des parents en ___ d’urgence ?',
        [['gérez-vous'], ['procédure'], ['cas']],
        {
          choices: [
            ['gérez-vous', 'gère-t-on pas', 'est-ce que'],
            ['procédure', 'tarif', 'allergie'],
            ['cas', 'délai', 'frais'],
          ],
          explain: b('Direct polite inversion « Comment gérez-vous… », feminine noun « procédure de contact », and « en cas d’urgence ».', 'Inversion « Comment gérez-vous », nom féminin « procédure » et locution « en cas d’urgence ».'),
        },
      ),
      ord(
        P.order,
        'Quelle est votre procédure d’alerte en cas d’incident médical ?',
        {
          tr: b('What is your alert procedure in case of a medical incident?', 'Quelle est votre procédure d’alerte en cas d’incident médical ?'),
          extra: ['combien'],
          explain: b('Feminine « Quelle est votre procédure d’alerte » + « en cas d’incident médical ? ».', 'Question nette au féminin : Quelle est votre procédure d’alerte + en cas d’incident médical ?'),
        },
      ),
      conj(
        'gérer',
        b('Present tense (handling allergies, emergencies, unexpected situations - watch accents é/è!)', 'Présent (gérer allergies, urgences, imprévus : attention à l’accent é/è)'),
        [
          ['je', 'gère'],
          ['tu', 'gères'],
          ['il / elle / on', 'gère'],
          ['nous', 'gérons'],
          ['vous', 'gérez'],
          ['ils / elles', 'gèrent'],
        ],
        {
          given: [0, 3],
          explain: b('Accent switches from é (gérer, nous gérons, vous gérez) to è before silent syllables (je gère, il gère, ils gèrent).', 'L’accent aigu devient grave devant syllabe muette (je gère, ils gèrent), mais reste é dans gérons / gérez.'),
        },
      ),
      say(
        'Comment gérez-vous les allergies alimentaires sévères, et quelle est votre procédure d’urgence auprès des parents en cas de besoin ?',
        b('How do you manage severe food allergies, and what is your emergency procedure with parents if needed?', 'Comment gérez-vous les allergies alimentaires sévères, et quelle est votre procédure d’urgence auprès des parents en cas de besoin ?'),
        { tip: b('Keep a steady, calm inflection on « allergies alimentaires sévères » and pause cleanly before « et quelle est ».', 'Prononcez « allergies alimentaires sévères » d’un ton posé puis marquez une courte pause.') },
      ),
    ],
    [
      b('Use calm protocol language (« Comment gérez-vous… ? », « Quelle est votre procédure… ? ») for allergies and emergencies.', 'Employez un vocabulaire de protocole calme (« Comment gérez-vous… ? », « procédure d’urgence ») pour santé et allergies.'),
      b('Always check staff vetting (background checks, pediatric first aid) and guaranteed sick-day backups.', 'Vérifiez toujours vérification des antécédents, secourisme pédiatrique et garantie de remplacement.'),
      b('Watch stem accent changes on « gérer » (je gère vs vous gérez).', 'Attention à l’alternance d’accent dans « gérer » (je gère contre vous gérez).'),
    ],
    [
      ['une allergie alimentaire', b('a food allergy', 'réaction immunitaire à certains aliments')],
      ['le casier judiciaire vierge', b('clean criminal record', 'attestation officielle prouvant l’absence de condamnation')],
      ['une procédure d’urgence', b('an emergency protocol', 'étapes précises suivies en cas d’accident ou malaise')],
      ['sur ordonnance', b('by doctor’s prescription', 'médicament autorisé par écrit par un médecin')],
      ['un remplacement garanti', b('guaranteed backup replacement', 'envoi d’un autre intervenant qualifié en cas d’imprévu')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eoa-06-l3-live-call-annecy-summer-camp', 'tef26-eoa-06-l3-appel-colonie-annecy'],
    b('Live phone simulation: Annecy lake summer camp', 'Appel simulé : colonie d’été à Annecy'),
    b('Navigate an audio-only B1 phone inquiry for an 8-day summer camp on Lake Annecy, checking water safety, allergies, and parent updates.', 'Mener un appel audio B1 pour une colonie de huit jours au lac d’Annecy en vérifiant sécurité nautique, allergies et nouvelles aux parents.'),
    [
      b('Handle multi-turn audio inquiries about water sports safety, certified lifeguards, and transport', 'Gérer un appel audio complet sur sécurité nautique, maîtres-nageurs et transport collectif'),
      b('Use B1 confirmation/reformulation stems (« Autrement dit… », « C’est très rassurant ») naturally', 'Utiliser reformulation et réactions rassurantes (« Autrement dit… », « C’est très rassurant ») avec naturel'),
      b('Dictate and speak detailed parent safety & emergency-contact questions accurately', 'Écrire sous dictée et prononcer nettement des questions précises sur les contacts d’urgence'),
    ],
    13,
    [
      card(
        b('Reassuring reactions & follow-up probes on safety calls', 'Réagir avec mesure et relancer sur la sécurité'),
        b(
          'On safety calls, natural reactions build warm rapport with the camp director before your follow-up probe:',
          'Dans un appel à une colonie, réagissez avec calme pour instaurer la confiance avant de creuser un point précis :',
        ),
        {
          ex: [
            ['C’est très rassurant, je vous remercie. Et concernant les sorties en voile, un test de natation est-il exigé ?', b('That is very reassuring, thank you. And regarding sailing outings, is a swimming test required?', 'Valorise la sécurité puis relance sur les sports d’eau.')],
            ['Autrement dit, une ligne téléphonique reste joignable vingt-quatre heures sur vingt-quatre ?', b('In other words, a phone line remains reachable twenty-four hours a day?', 'Reformule pour confirmer le contact d’urgence.')],
            ['Parfait, c’est noté. Comment les parents reçoivent-ils des nouvelles durant ces huit jours ?', b('Perfect, noted. How do parents receive updates during these eight days?', 'Enchaîne sur la communication avec les familles.')],
          ],
        },
      ),
      doc(
        DOC_AD_COLO_ANNECY,
        b('Check this Annecy summer camp ad. Which set lists ONLY missing B1 safety, cost & logistics questions?', 'Observez cette annonce de colonie à Annecy. Quelle option ne vise QUE des informations absentes ?'),
        [
          b('Total price & coach transport, supervision ratio, swimming/sailing safety test, allergy meals, and emergency contact line', 'Tarif total et trajet en car, taux d’encadrement, brevet nautique, gestion des allergies et ligne d’urgence'),
          b('How many days the summer camp lasts and what ages are accepted', 'Combien de jours dure la colonie et quelle tranche d’âge est accueillie'),
          b('Whether sailing, mountain hiking, and chalet evenings are on the program', 'Si voile, randonnée en montagne et veillées en chalet sont prévues'),
          b('Which lakeside city hosts the holiday camp', 'Au bord de quel lac se déroule le séjour'),
        ],
        {
          timer: 35,
          explain: b('8 days, 9-13 age group, sailing/hiking/evenings, and Lake Annecy are printed; price, bus transport, ratios, water safety, allergies, and parent emergency line are missing!', 'Durée de 8 jours, âges 9-13 ans, activités et Annecy sont écrits ; prix, transport, sécurité nautique, allergies et urgence manquent.'),
        },
      ),
      dlg(
        b('Audio phone call: calling the Lake Annecy summer camp secretariat', 'Appel téléphonique : secrétariat de la colonie d’Annecy'),
        b('Listen carefully to Madame Garnier at the camp office and choose the sharpest B1 response at each stage.', 'Écoutez Madame Garnier au secrétariat et choisissez la réplique B1 la plus pertinente à chaque tour.'),
        [['Vous', 'f'], ['Madame Garnier', 'f2']],
        [
          [0, { options: ['Allô, bonjour Madame ! Je vous appelle au sujet de votre colonie au bord du lac d’Annecy. Auriez-vous quelques minutes pour répondre à mes questions de sécurité et d’organisation ?', 'Bonjour ! Est-ce que le séjour dure bien huit jours avec de la voile et des randonnées pour les neuf à treize ans ?', 'Salut Madame, tu prends combien d’enfants dans ton chalet d’Annecy ?'], explain: b('Polite vous opening referencing the camp and asking availability without repeating printed activities or age span.', 'Ouverture polie au vouvoiement annonçant sécurité et organisation sans répéter les mentions imprimées.') }],
          [1, 'Bonjour Madame ! Oui, avec grand plaisir, je suis disponible pour vous renseigner. Votre enfant a-t-il déjà participé à un séjour collectif ?', 'Hello Madam! Yes, gladly, I am free to inform you. Has your child already attended a group stay before?'],
          [0, { options: ['Ce serait sa première expérience en colonie, d’où mon attention à l’encadrement. Pourriez-vous m’indiquer le ratio animateurs-enfants ainsi que le tarif tout compris, transport inclus ?', 'Oui, plusieurs fois ! Est-ce que les veillées en chalet sont conviviales ?', 'Où se trouve exactement le lac d’Annecy ?'], explain: b('Gives helpful family context (« première expérience ») and probes missing supervision ratio + all-in cost.', 'Explique le contexte (« première expérience ») puis demande ratio d’encadrement et tarif tout compris.') }],
          [1, 'Je comprends tout à fait ! Nous prévoyons un animateur pour sept enfants, plus une infirmière dédiée sur place. Le séjour coûte six cent quatre-vingts euros tout compris au départ de Lyon en autocar accompagné.', 'I completely understand! We schedule one counselor per seven children, plus a dedicated nurse on site. The stay costs six hundred eighty euros all-inclusive departing from Lyon by supervised coach.'],
          [0, { options: ['Un adulte pour sept avec une infirmière sur place, c’est extrêmement rassurant ! Concernant les séances de voile sur le lac, quelles règles de sécurité et quel brevet nautique exigez-vous ?', 'Six cent quatre-vingts euros depuis Lyon ! Est-ce que l’autocar a la climatisation ?', 'Combien d’animateurs avez-vous par groupe déjà ?'], explain: b('Reacts warmly to the nurse and ratio, then smoothly probes missing water-sports safety protocols.', 'Salue la présence de l’infirmière puis enchaîne logiquement sur la sécurité des séances de voile.') }],
          [1, 'Chaque enfant doit présenter une attestation de réussite nautique préalable, porte obligatoirement un gilet de sauvetage et reste encadré par un moniteur fédéral ainsi qu’un bateau de sécurité. Pour les allergies, notre cuisinier prépare des plateaux séparés.', 'Every child must present a prior swim-safety certificate, necessarily wears a life vest, and stays supervised by a certified instructor plus a safety boat. For allergies, our cook prepares separate trays.'],
          [0, { options: ['Autrement dit, même les allergies sévères sont gérées en cuisine séparée ? Et quel numéro d’astreinte pouvons-nous appeler en cas d’urgence pendant la semaine ?', 'Très bien, merci beaucoup, au revoir !', 'Est-ce que les enfants doivent porter un gilet de sauvetage dans le chalet ?'], explain: b('Demonstrates B1 reformulation on kitchen allergy separation and asks the crucial emergency contact question!', 'Reformule sur la cuisine séparée pour allergies puis pose la question clé sur le numéro d’astreinte d’urgence.') }],
        ],
        true,
      ),
      hear(
        'Les parents reçoivent un message avec photos tous les deux soirs sur une messagerie sécurisée, et un numéro d’urgence reste joignable vingt-quatre heures sur vingt-quatre auprès de la direction.',
        b('How are parents updated and reachable during the camp?', 'Comment les parents ont-ils des nouvelles et restent-ils joignables durant le séjour ?'),
        [
          b('Updates with photos every two evenings via secure messaging, plus a 24-hour management emergency phone line', 'Nouvelles avec photos tous les deux soirs sur messagerie sécurisée, plus ligne d’urgence vingt-quatre heures sur vingt-quatre'),
          b('Daily morning phone calls from children plus weekend visits at the chalet', 'Appels téléphoniques tous les matins et visites possibles au chalet le week-end'),
          b('Photos posted publicly on social media every afternoon with no phone contact', 'Photos publiées chaque après-midi sur les réseaux sociaux sans ligne téléphonique'),
          b('Written letters mailed once after the 8-day camp ends', 'Une lettre postale envoyée uniquement après la fin des huit jours'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('Listen for « tous les deux soirs sur une messagerie sécurisée » and « numéro d’urgence… vingt-quatre heures sur vingt-quatre ».', 'Repérez « tous les deux soirs », « messagerie sécurisée » et « vingt-quatre heures sur vingt-quatre ».'),
        },
      ),
      dict(
        'Quel numéro d’urgence reste joignable à tout moment pendant la colonie ?',
        {
          voice: 'm',
          hint: b('Watch « numéro d’urgence » and « joignable à tout moment ».', 'Attention à l’orthographe de « joignable » et à « à tout moment ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Si je comprends bien, le transport en autocar accompagné et l’assurance responsabilité civile sont déjà compris dans le séjour ?', 'Si je comprends bien, le transport en autocar accompagné et l’assurance responsabilité civile sont déjà compris dans le séjour ?'),
          b('Donc le bus est gratuit et il n’y a rien d’autre à payer ?', 'Donc le bus est gratuit et il n’y a rien d’autre à payer ?'),
          b('Je n’ai pas bien saisi qui paie l’autocar depuis Lyon.', 'Je n’ai pas bien saisi qui paie l’autocar depuis Lyon.'),
          b('Est-ce que vous avez un gilet pour la voile et le bus ?', 'Est-ce que vous avez un gilet pour la voile et le bus ?'),
        ],
        {
          fr: 'Comment confirmer avec nuance que le trajet encadré et l’assurance sont inclus ?',
          explain: b('B1 reformulation « Si je comprends bien… » + exact vocabulary (« autocar accompagné », « assurance responsabilité civile »).', 'Reformulation B1 précise : Si je comprends bien + autocar accompagné + assurance responsabilité civile.'),
        },
      ),
      sort(
        b('Sort each question into: Health & Allergies, Outings & Safety, or Communication & Emergency.', 'Classez chaque question : Santé et allergies, Sorties et sécurité, ou Communication et urgence.'),
        [b('Health & allergies', 'Santé et allergies'), b('Outings & safety', 'Sorties et sécurité'), b('Parent updates & emergency', 'Communication et urgence')],
        [
          ['Un protocole spécifique encadre-t-il les allergies aux fruits à coque ?', 0],
          ['Le port du casque et du gilet de sauvetage est-il systématique ?', 1],
          ['Un numéro d’astreinte permet-il de joindre la direction la nuit ?', 2],
          ['Une infirmière ou un référent sanitaire réside-t-il sur le centre ?', 0],
          ['Un test de natation préalable est-il exigé avant les activités nautiques ?', 1],
          ['Comment les familles reçoivent-elles des nouvelles durant le séjour ?', 2],
        ],
      ),
      gap(
        P.completeText,
        'Un ___ sanitaire est-il présent sur place ? Et quel ___ d’astreinte faut-il ___ en cas d’urgence la nuit ?',
        [['référent'], ['numéro'], ['composer']],
        {
          choices: [
            ['référent', 'gilet', 'autocar'],
            ['numéro', 'protocole', 'brevet'],
            ['composer', 'encadrer', 'gérer'],
          ],
          explain: b('Terms: « référent sanitaire » (health coordinator), « numéro d’astreinte », and verb « composer un numéro » (dial a number).', 'Vocabulaire exact : référent sanitaire, numéro d’astreinte, composer un numéro.'),
        },
      ),
      ord(
        P.order,
        'Un test de natation préalable est-il exigé avant la voile ?',
        {
          tr: b('Is a prior swimming test required before sailing?', 'Un test de natation préalable est-il exigé avant la voile ?'),
          extra: ['est-ce'],
          explain: b('Masculine singular subject « Un test de natation préalable » + inversion « est-il exigé » + « avant la voile ? ».', 'Inversion avec sujet masculin singulier : Un test… est-il exigé avant la voile ?'),
        },
      ),
      pairs(
        P.match,
        [
          ['Un référent sanitaire', b('A designated health officer', 'Personne chargée des soins et médicaments au camp.')],
          ['Une messagerie sécurisée', b('A secure parent messaging portal', 'Espace protégé pour partager nouvelles et photos.')],
          ['Un gilet de sauvetage', b('A life jacket / vest', 'Équipement obligatoire pour les activités sur l’eau.')],
          ['Le trajet accompagné', b('Supervised group travel', 'Voyage en car ou en train avec animateurs dès le départ.')],
          ['Joignable à tout moment', b('Reachable at any time', 'Ligne ouverte jour et nuit en cas d’imprévu.')],
        ],
      ),
      say(
        'Un adulte pour sept enfants avec une infirmière sur place, c’est extrêmement rassurant ! Et quel numéro d’astreinte reste joignable en cas d’urgence ?',
        b('One adult for seven children with a nurse on site is extremely reassuring! And which emergency hotline remains reachable in case of an emergency?', 'Un adulte pour sept enfants avec une infirmière sur place, c’est extrêmement rassurant ! Et quel numéro d’astreinte reste joignable en cas d’urgence ?'),
        { tip: b('Sound genuinely reassured on the first sentence before asking cleanly about the emergency number.', 'Exprimez votre soulagement sur « extrêmement rassurant ! » avant de poser la question d’urgence.') },
      ),
    ],
    [
      b('React warmly when a camp offers strong safeguards (« C’est extrêmement rassurant ! ») before asking the next probe.', 'Réagissez positivement aux bonnes garanties (« C’est extrêmement rassurant ! ») avant de poursuivre.'),
      b('On camps and outings, verify swimming tests, life vests, separate allergy prep, and 24/7 emergency phone lines.', 'En colonie ou sortie, vérifiez brevet nautique, gilet, cuisine séparée pour allergies et ligne d’urgence permanente.'),
      b('Always clarify how and how often parents receive updates without disrupting camp routines.', 'Vérifiez par quel canal et à quelle fréquence les parents reçoivent des nouvelles.'),
    ],
    [
      ['un référent sanitaire', b('a camp health coordinator', 'personne chargée du suivi médical et des trousses de secours')],
      ['un gilet de sauvetage', b('a life jacket', 'équipement flottant obligatoire pour les sports d’eau')],
      ['un numéro d’astreinte', b('an on-call emergency line', 'téléphone de garde ouvert jour et nuit')],
      ['composer un numéro', b('to dial a phone number', 'taper les chiffres pour appeler quelqu’un')],
      ['rassurant', b('reassuring', 'qui calme l’inquiétude et inspire confiance')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eoa-06-l4-local-services-10-questions', 'tef26-eoa-06-l4-services-locaux-et-10-questions'],
    b('Local home services, subsidies & hitting 10 questions', 'Services à domicile, aides et cap des 10 questions'),
    b('Adapt the 5-axis care checklist to local home-help and senior services in Québec, checking pricing, tax credits, vetting, and emergencies.', 'Adapter la grille des services aux aides à domicile au Québec en vérifiant tarifs, crédits d’impôt, fiabilité et urgences.'),
    [
      b('Apply a 5-pillar care/service checklist to hit ~10 distinct B1 questions effortlessly', 'Utiliser la grille soins et services en 5 axes pour poser environ 10 questions B1'),
      b('Verify hourly rates, tax credits/subsidies, liability insurance, and caregiver continuity cleanly', 'Vérifier tarif horaire, aides financières, assurance responsabilité et continuité de l’intervenant'),
      b('Handle tight scheduling minimums or cancellation fees smoothly in an audio phone call', 'Gérer poliment un minimum d’heures ou des frais d’annulation en appel audio'),
    ],
    13,
    [
      tip(
        b('The 5-Axis Care & Service Grid for 10 Questions Every Time', 'La grille Services en 5 axes : 10 questions à coup sûr'),
        b(
          'Whether calling a summer camp, nanny agency, or local home-help service, run through 5 clear themes (2 questions each = **10 questions**): **1. Supervision & Vetting** (ratio/experience, background check, same caregiver continuity), **2. Health & Allergies** (dietary restrictions, medication, first-aid training), **3. Safety & Emergencies** (alert procedure, insurance, backup replacement), **4. Schedule & Rules** (hours, minimum duration, cancellation notice), **5. Budget & Aid** (rates, tax credits/subsidies, sibling/pack discounts).',
          'Que vous appeliez un camp, une garde d’enfants ou une aide à domicile, suivez 5 axes (2 questions par axe = **10 questions**) : **1. Équipe** (taux d’encadrement, casier vierge, stabilité de l’intervenant), **2. Santé** (allergies, médicaments, secourisme), **3. Sécurité** (urgence, assurance, remplacement), **4. Horaires** (plages, durée minimale, préavis), **5. Budget** (tarif, crédit d’impôt ou aides, réductions).',
        ),
      ),
      flash(
        b('Home services, subsidies & continuity vocabulary', 'Services locaux, aides financières et continuité'),
        [
          ['un crédit d’impôt', b('a tax credit / deduction', 'réduction fiscale accordée pour services à la personne ou garde')],
          ['la stabilité de l’intervenant', b('continuity of the same caregiver', 'fait d’avoir toujours la même personne connue à domicile')],
          ['une assurance responsabilité', b('liability insurance', 'garantie couvrant tout dommage ou accident involontaire')],
          ['un engagement minimal', b('a minimum hours/contract commitment', 'nombre d’heures minimum exigé par semaine ou visite')],
          ['sans frais d’ouverture', b('with no registration/setup fee', 'sans coût administratif pour ouvrir le dossier')],
          ['dans les meilleurs délais', b('as promptly as possible', 'rapidement et efficacement')],
        ],
      ),
      doc(
        DOC_AD_SERVICE_SENIORS,
        b('Review this Québec home-help service ad. Which 3 questions cover essential MISSING B1 concerns?', 'Observez cette annonce d’aide à domicile à Québec. Quelles 3 questions portent sur des aspects B1 absents ?'),
        [
          b('Hourly rate & tax-credit eligibility, staff vetting & liability insurance, and emergency/backup protocol', 'Tarif horaire et admissibilité au crédit d’impôt, contrôle du personnel et assurance, protocole d’urgence et remplacement'),
          b('Whether services include groceries, meal prep, companionship, and light housework', 'Si l’aide couvre courses, repas, compagnie et petits travaux ménagers'),
          b('Who the home-help services are intended for (seniors and busy families)', 'À qui s’adressent les services proposés par Entraide Québec'),
          b('Whether callers can ask for a free estimate by telephone', 'S’il est possible de demander une estimation gratuite par téléphone'),
        ],
        {
          timer: 35,
          explain: b('Services offered, target clients, and free estimate are written; hourly tariff, tax credits/subsidies, vetting, insurance, backup, and minimum hours are missing!', 'Tâches, public et estimation gratuite sont déjà mentionnés ; tarif, aides fiscales, vérifications, assurance et urgence manquent.'),
        },
      ),
      dlg(
        b('Audio phone call: checking home care for an elderly parent in Québec', 'Appel téléphonique : organiser une aide à domicile pour un parent'),
        b('Listen to Monsieur Bouchard at Entraide Québec and handle minimum booking rules with tact and B1 precision.', 'Écoutez Monsieur Bouchard chez Entraide Québec et gérez avec tact la durée minimale et les règles d’annulation.'),
        [['Vous', 'f'], ['Monsieur Bouchard', 'm']],
        [
          [0, 'Allô, bonjour Monsieur ! Je vous appelle pour mon père âgé qui habite à Québec et aurait besoin d’aide deux fois par semaine. Auriez-vous un moment pour me renseigner ?', 'Hello Sir! I am calling regarding my elderly father who lives in Québec City and needs help twice a week. Would you have a moment to inform me?'],
          [1, 'Bonjour Madame ! Oui, avec plaisir, je suis disponible. Souhaitez-vous d’abord des précisions sur les tarifs ou sur la sélection de nos intervenants ?', 'Hello Madam! Yes, gladly, I am available. Would you like details on our rates or on how we select our caregivers first?'],
          [0, { options: ['Les deux aspects sont importants pour notre famille. Pourriez-vous d’abord me préciser comment vous sélectionnez vos intervenants et si mon père conservera la même personne ?', 'Juste le tarif horaire ! Est-ce que vous faites bien les courses et les repas ?', 'Pourquoi ne donnez-vous pas vos prix dans votre annonce ?'], explain: b('Values both safety and cost smoothly, then prioritizes caregiver vetting and continuity (« conservera la même personne »).', 'Donne la priorité au sérieux de l’équipe (sélection et stabilité) avec une tournure polie.') }],
          [1, 'Nous vérifions les références, les antécédents judiciaires et le secourisme de chaque salarié, et nous attribuons un intervenant attitré. En revanche, nous exigeons un bloc minimal de trois heures par visite pour trente-deux dollars de l’heure.', 'We verify references, background records, and first-aid certification for each employee, and we assign a dedicated caregiver. However, we require a minimum three-hour block per visit at thirty-two dollars per hour.'],
          [0, { options: ['Je comprends cette exigence minimale de trois heures, et avoir un intervenant attitré est essentiel pour lui. Ces heures ouvrent-elles droit à un crédit d’impôt provincial, et que prévoyez-vous si l’aide-soignant tombe malade ?', 'Trois heures minimum à trente-deux dollars ? C’est beaucoup trop cher, laissez tomber !', 'Est-ce que vous vérifiez bien les antécédents judiciaires de chaque salarié ?'], explain: b('Accepts the 3-hour minimum gracefully, celebrates caregiver continuity, and probes tax credits plus sick-day backup!', 'Accueille la règle de trois heures avec tact puis vérifie crédit d’impôt et remplacement en cas de maladie.') }],
          [1, 'Oui, nos factures sont admissibles au crédit d’impôt pour maintien à domicile, nous possédons une assurance responsabilité complète et nous remplaçons toute absence sous trois heures. En cas d’annulation de votre côté, il suffit de prévenir quarante-huit heures à l’avance.', 'Yes, our invoices qualify for the home-support tax credit, we hold full liability insurance, and we replace any absence within three hours. For cancellation on your side, simply give forty-eight hours’ notice.'],
          [0, { options: ['C’est très rassurant et complet ! Si je comprends bien, l’estimation à domicile reste gratuite et sans engagement ? Quand un conseiller pourrait-il passer rencontrer mon père ?', 'D’accord, quarante-huit heures à l’avance. Au revoir !', 'Quelle est l’assurance responsabilité que vous possédez déjà ?'], explain: b('Confirms free no-obligation assessment and schedules the logical next step warmly!', 'Valide le caractère gratuit et sans engagement de la rencontre initiale avant de proposer un rendez-vous.') }],
        ],
        true,
      ),
      hear(
        'En cas de malaise ou d’incident à domicile, l’intervenant contacte aussitôt les services d’urgence puis appelle les deux membres de la famille inscrits sur la fiche médicale.',
        b('What exact two-step protocol happens if an incident occurs at home?', 'Quel protocole précis en deux étapes s’applique en cas de malaise à domicile ?'),
        [
          b('The caregiver immediately calls emergency services, then phones the two family members on the medical sheet', 'L’intervenant appelle d’abord les secours d’urgence puis prévient les deux proches inscrits sur la fiche'),
          b('The caregiver drives the senior to the clinic personally without notifying anyone', 'L’intervenant emmène la personne à la clinique sans prévenir sa famille'),
          b('The agency waits two hours before deciding whether to contact family members', 'L’agence attend deux heures avant d’appeler les deux membres de la famille'),
          b('Only the neighbor is called because medical sheets are kept private', 'Seul le voisin est appelé car les fiches médicales restent confidentielles'),
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('Listen for sequence markers « aussitôt » (immediately calls emergency services) and « puis » (then calls the two family contacts).', 'Repérez l’ordre des deux actions : « contacte aussitôt les services d’urgence puis appelle les deux membres de la famille ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Vos prestations ouvrent-elles droit à un crédit d’impôt, et garantissez-vous la continuité du même intervenant chaque semaine ?', 'Vos prestations ouvrent-elles droit à un crédit d’impôt, et garantissez-vous la continuité du même intervenant chaque semaine ?'),
          b('Est-ce que le gouvernement paye pour toi et tu envoies toujours la même fille ?', 'Est-ce que le gouvernement paye pour toi et tu envoies toujours la même fille ?'),
          b('Pourriez-vous me dire si ouvrent-elles droit vos factures à un crédit d’impôt ?', 'Pourriez-vous me dire si ouvrent-elles droit vos factures à un crédit d’impôt ?'),
          b('Pourquoi demandez-vous toujours trois heures par visite chez les personnes âgées ?', 'Pourquoi demandez-vous toujours trois heures par visite chez les personnes âgées ?'),
        ],
        {
          fr: 'Quelle question B1 vérifie avec justesse les aides fiscales et la stabilité de l’aide à domicile ?',
          explain: b('Accurate French expressions (« ouvrent-elles droit à un crédit d’impôt », « continuité du même intervenant ») with clean inversion.', 'Formulations soutenues et précises : ouvrent-elles droit à un crédit d’impôt + continuité du même intervenant.'),
        },
      ),
      sort(
        b('Sort each question into the 5-Axis Care Grid: Vetting & Continuity, Safety & Emergency, or Budget & Scheduling.', 'Classez chaque question selon la grille B1 : Fiabilité, Sécurité et urgence, ou Budget et horaires.'),
        [b('Vetting & continuity', 'Fiabilité et stabilité'), b('Safety & emergency', 'Sécurité et urgence'), b('Budget, aid & rules', 'Budget, aides et règles')],
        [
          ['Votre agence vérifie-t-elle les références et le casier de chaque salarié ?', 0],
          ['Êtes-vous couverts par une assurance responsabilité civile en cas d’accident ?', 1],
          ['Existe-t-il un nombre d’heures minimal par intervention à domicile ?', 2],
          ['Ma famille aura-t-elle affaire à un intervenant attitré chaque semaine ?', 0],
          ['Quelle procédure d’alerte appliquez-vous si un malaise survient ?', 1],
          ['Vos factures permettent-elles de bénéficier d’un crédit d’impôt ?', 2],
        ],
      ),
      gap(
        P.completeText,
        'Vos prestations ___ -elles droit à un crédit d’impôt ? Et comment ___ le remplacement si notre ___ attitré tombe malade ?',
        [['ouvrent'], ['assurez-vous'], ['intervenant']],
        {
          choices: [
            ['ouvrent', 'ouvre', 'garantissent'],
            ['assurez-vous', 'assure-t-il', 'est-ce que'],
            ['intervenant', 'crédit', 'préavis'],
          ],
          explain: b('Plural subject « Vos prestations ouvrent-elles droit », polite inversion « assurez-vous », and « intervenant attitré ».', 'Accord pluriel « Vos prestations ouvrent-elles », inversion « assurez-vous » et « intervenant attitré ».'),
        },
      ),
      ord(
        P.order,
        'Vos services ouvrent-ils droit à une réduction ou un crédit d’impôt ?',
        {
          tr: b('Do your services qualify for a tax reduction or tax credit?', 'Vos services ouvrent-ils droit à une réduction ou un crédit d’impôt ?'),
          extra: ['est-ce'],
          explain: b('Plural noun inversion « Vos services ouvrent-ils droit » + « à une réduction ou un crédit d’impôt ? ».', 'Inversion avec sujet pluriel : Vos services ouvrent-ils droit à…'),
        },
      ),
      say(
        'Vos prestations ouvrent-elles droit à un crédit d’impôt, et comment garantissez-vous le remplacement rapide si l’intervenant attitré est absent ?',
        b('Do your services qualify for a tax credit, and how do you guarantee fast replacement if the dedicated caregiver is absent?', 'Vos prestations ouvrent-elles droit à un crédit d’impôt, et comment garantissez-vous le remplacement rapide si l’intervenant attitré est absent ?'),
        { tip: b('Deliver « ouvrent-elles droit à un crédit d’impôt » cleanly, then stress « remplacement rapide ».', 'Enchaînez « ouvrent-elles droit » sans hésiter puis mettez en relief « remplacement rapide ». ') },
      ),
      say(
        'Tout cela est extrêmement rassurant ! Je discute de ces éléments avec mon père ce soir et je vous rappelle demain pour convenir d’un rendez-vous, bonne journée !',
        b('All of this is extremely reassuring! I will discuss these points with my father tonight and call you back tomorrow to arrange an appointment, have a nice day!', 'Tout cela est extrêmement rassurant ! Je discute de ces éléments avec mon père ce soir et je vous rappelle demain pour convenir d’un rendez-vous, bonne journée !'),
        { tip: b('Keep a warm, measured B1 rhythm through « convenir d’un rendez-vous » and end cleanly on « bonne journée ! ».', 'Gardez un ton chaleureux et posé jusqu’à « bonne journée ! ». ') },
      ),
    ],
    [
      b('Apply the 5-axis care checklist (Team, Health/Allergies, Safety/Backup, Schedule/Notice, Budget/Tax Aid) to hit 10 questions.', 'Appliquez les 5 axes (Équipe, Santé, Sécurité, Horaires, Budget/Aides) pour réussir 10 questions sans oubli.'),
      b('Ask about caregiver continuity (« intervenant attitré »), background checks, liability insurance, and tax credits (« crédit d’impôt »).', 'Vérifiez toujours stabilité de l’intervenant, casier vierge, assurance responsabilité et aides fiscales.'),
      b('Close family service calls calmly by proposing to consult relatives and call back to set an assessment.', 'Concluez calmement en indiquant consulter votre proche avant de rappeler pour fixer une visite.'),
    ],
    [
      ['un intervenant attitré', b('a dedicated / assigned caregiver', 'même professionnel suivant régulièrement la famille')],
      ['ouvrir droit à', b('to qualify for / entitle one to', 'permettre légalement d’obtenir une aide ou un crédit d’impôt')],
      ['un crédit d’impôt', b('a tax credit', 'somme déduite ou remboursée sur les impôts')],
      ['une assurance responsabilité', b('liability insurance', 'protection couvrant les dommages matériels ou corporels')],
      ['convenir d’un rendez-vous', b('to arrange / agree on an appointment', 'fixer ensemble une date et une heure de rencontre')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eoa-06-l5-graded-tef-assignment', 'tef26-eoa-06-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Childcare & Camp Call (B1)', 'Devoir noté type TEF : appel centre de loisirs (B1)'),
    b('Complete your graded B1 TEF Section A assignment on a Toulouse leisure center listing with timed checks and a full audio phone call.', 'Réussir le devoir noté type TEF Section A (B1) sur un centre de loisirs à Toulouse avec exercices chronométrés et appel audio complet.'),
    [
      b('Filter printed Toulouse center details from 10 genuine safety & care questions under timing', 'Écarter les mentions écrites du centre toulousain pour poser 10 vraies questions sous chrono'),
      b('Catch single-play spoken policies on supervision ratios, severe allergies, outings, and sibling rates', 'Saisir encadrement, allergies sévères, sécurité des sorties et réductions dès la première écoute'),
      b('Lead the full B1 audio-only phone call for Centre Les Écureuils from greeting to warm sign-off', 'Réussir l’appel téléphonique audio complet au Centre Les Écureuils de l’accueil à la clôture'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section A Childcare & Camp Call (B1)', 'Devoir noté type TEF : EO Section A Centre de loisirs et garde (B1)'),
        b(
          '**Exam Protocol**: Read the Toulouse leisure center ad carefully, complete the timed reading, listening, grammar, and dictation drills (zero penalty on MCQs), then lead the **capstone audio-only phone call** covering ~10 varied formal B1 questions: **supervision ratios**, **staff first-aid diplomas**, **severe food allergies**, **trip safety**, **emergency contacts**, **hours**, and **rates/discounts**.',
          '**Protocole d’examen** : lisez l’annonce du centre de loisirs à Toulouse, validez les épreuves chronométrées (zéro pénalité), puis menez l’**appel téléphonique audio complet** en posant environ **10 questions B1 variées** : **taux d’encadrement**, **secourisme**, **allergies alimentaires**, **sécurité des sorties**, **contacts d’urgence**, **horaires** et **tarifs**.',
        ),
      ),
      doc(
        DOC_EXAM_CENTRE_TOULOUSE,
        b('Which single group lists ONLY information ALREADY printed in the Toulouse leisure center ad?', 'Quelle option liste UNIQUEMENT des informations DÉJÀ écrites dans l’annonce de Toulouse ?'),
        [
          b('Age range 5 to 12, Wednesdays and school holidays, sports/cooking/cultural outings, phone registration', 'Enfants de 5 à 12 ans, mercredis et vacances scolaires, sport/cuisine/sorties culturelles, inscription par téléphone'),
          b('Supervision ratio per age group, staff first-aid certification, and severe allergy protocol', 'Taux d’encadrement par âge, diplômes de secourisme et gestion des allergies alimentaires'),
          b('Daily or weekly rate, sibling discount, lunch/snack inclusion, and extended care hours', 'Tarif journalier ou hebdomadaire, réduction fratrie, repas inclus et horaires d’accueil'),
          b('Emergency parent contact rules, trip transport safety, and exact street address', 'Procédure d’urgence parents, sécurité des trajets en sortie et adresse exacte'),
        ],
        {
          timer: 40,
          explain: b('Age span (5-12), Wednesdays/holidays, activity types, Toulouse, and phone enrollment are printed; ratios, certifications, allergies, prices, hours, safety, and emergency rules are missing!', 'Âges, mercredis/vacances, activités, Toulouse et inscription par téléphone sont écrits ; tout le reste est à demander.'),
        },
      ),
      hear(
        'Allô, bonjour ! Oui, je dirige le centre Les Écureuils et j’ai cinq minutes à vous accorder. Quel âge ont vos enfants et pour quelle période souhaitez-vous les inscrire ?',
        b('Choose your strongest B1 opening answering her question and starting with a key safety/supervision inquiry.', 'Choisissez votre meilleure réplique B1 répondant à sa question puis posant une première question clé sur l’encadrement.'),
        [
          b('Bonjour Madame ! Ma fille a six ans et nous envisageons les mercredis de l’année scolaire. Pourriez-vous d’abord m’indiquer le taux d’encadrement pour son âge et si vos animateurs sont formés aux premiers secours ?', 'Bonjour Madame ! Ma fille a six ans et nous envisageons les mercredis de l’année scolaire. Pourriez-vous d’abord m’indiquer le taux d’encadrement pour son âge et si vos animateurs sont formés aux premiers secours ?'),
          b('Salut ! C’est bien pour les cinq à douze ans le mercredi avec des sorties culturelles ?', 'Salut ! C’est bien pour les cinq à douze ans le mercredi avec des sorties culturelles ?'),
          b('Ma fille a six ans, donnez-moi le prix exact par mercredi tout de suite, s’il vous plaît.', 'Ma fille a six ans, donnez-moi le prix exact par mercredi tout de suite, s’il vous plaît.'),
          b('Parfait, merci beaucoup pour tous ces renseignements et très bonne journée !', 'Parfait, merci beaucoup pour tous ces renseignements et très bonne journée !'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Answers child’s age and schedule (« six ans », « les mercredis ») cleanly, then asks missing ratio and first-aid qualifications via polite B1 phrasing.', 'Répond précisément sur l’âge et la période puis vérifie taux d’encadrement et secourisme.'),
        },
      ),
      hear(
        'Pour les cinq à six ans, nous comptons un animateur pour sept enfants, tous titulaires du diplôme de secourisme. En revanche, concernant les allergies sévères aux arachides, nous demandons aux parents de fournir un panier-repas étiqueté.',
        b('What exact rule applies if a child has a severe peanut allergy?', 'Quelle règle exacte s’applique si un enfant présente une allergie sévère aux arachides ?'),
        [
          b('Parents must provide a labeled packed lunch, while the ratio is 1 certified first-aid staff per 7 children aged 5-6', 'Les parents doivent apporter un panier-repas étiqueté, et le taux est d’un animateur secouriste pour sept enfants de cinq à six ans'),
          b('The camp canteen cooks a special peanut-free meal at no extra charge', 'La cantine du centre prépare elle-même un repas sans arachides sans surcoût'),
          b('Children with food allergies are not allowed to attend Wednesday sessions', 'Les enfants allergiques ne sont pas admis au centre le mercredi'),
          b('Staff hold no first-aid certificates for the five-to-six age group', 'Les animateurs des cinq à six ans n’ont pas de formation aux premiers secours'),
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('Listen for « panier-repas étiqueté » (labeled lunchbox provided by parents for severe peanut allergy) plus 1:7 first-aid ratio.', 'Repérez « un panier-repas étiqueté » fourni par les parents et le ratio d’un animateur secouriste pour sept enfants.'),
        },
      ),
      mc(
        P.form,
        [
          b('Quelle est votre procédure d’urgence en cas d’accident lors d’une sortie culturelle, et quels sont les horaires précis du matin et du soir ?', 'Quelle est votre procédure d’urgence en cas d’accident lors d’une sortie culturelle, et quels sont les horaires précis du matin et du soir ?'),
          b('Quel est votre procédure d’urgence et à quelle heure commence-t-il les mercredis ?', 'Quel est votre procédure d’urgence et à quelle heure commence-t-il les mercredis ?'),
          b('Est-ce que tu appelles les parents vite si un enfant se blesse dehors ?', 'Est-ce que tu appelles les parents vite si un enfant se blesse dehors ?'),
          b('Pourriez-vous me dire quelle est-elle votre adresse à Toulouse ?', 'Pourriez-vous me dire quelle est-elle votre adresse à Toulouse ?'),
        ],
        {
          timer: 30,
          explain: b('Feminine « Quelle est votre procédure d’urgence », masculine plural « quels sont les horaires précis », and clean formal register.', 'Accords justes : Quelle est votre procédure (fém.) et quels sont les horaires précis (masc. pl.).'),
        },
      ),
      gap(
        P.completeText,
        'Comment ___ les allergies alimentaires ? Vos prestations ___ -elles droit à un tarif ___ dès le deuxième enfant inscrit ?',
        [['gérez-vous'], ['ouvrent'], ['dégressif']],
        {
          choices: [
            ['gérez-vous', 'gère-t-on pas', 'est-ce que'],
            ['ouvrent', 'ouvre', 'déclarent'],
            ['dégressif', 'sanitaire', 'étiqueté'],
          ],
          explain: b('Inversion « gérez-vous », plural « Vos prestations ouvrent-elles droit », and masculine « tarif dégressif ».', 'Inversion « gérez-vous », pluriel « ouvrent-elles droit » et adjectif « tarif dégressif ».'),
        },
      ),
      ord(
        P.order,
        'Qui faut-il contacter en priorité en cas d’urgence médicale ?',
        {
          tr: b('Whom should one contact first in case of a medical emergency?', 'Qui faut-il contacter en priorité en cas d’urgence médicale ?'),
          extra: ['est-ce'],
          explain: b('Interrogative pronoun « Qui » + impersonal inversion « faut-il contacter » + « en priorité en cas d’urgence médicale ? ».', 'Pronom « Qui » suivi de « faut-il contacter en priorité en cas d’urgence médicale ? ».'),
        },
      ),
      conj(
        'contacter',
        b('Present tense (contacting parents, emergency services, or camp directors)', 'Présent (contacter les parents, les secours ou la direction)'),
        [
          ['je', 'contacte'],
          ['tu', 'contactes'],
          ['il / elle / on', 'contacte'],
          ['nous', 'contactons'],
          ['vous', 'contactez'],
          ['ils / elles', 'contactent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb used constantly on care calls: « Comment contactez-vous les familles en cas de fièvre ? ».', 'Verbe régulier en -er essentiel : « Qui contacte les parents en premier ? », « Comment vous contactons-nous ? ».'),
        },
      ),
      dict(
        'Le tarif hebdomadaire comprend-il le déjeuner chaud ainsi que le goûter de l’après-midi ?',
        {
          voice: 'm',
          hint: b('Notice inversion « comprend-il » (singular verb with le tarif), « déjeuner », and « goûter ».', 'Attention à l’inversion « comprend-il », à l’accent aigu de « déjeuner » et au circonflexe de « goûter ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-A Audio Phone Call: Centre Les Écureuils (Toulouse)', 'Appel noté TEF EO-A : Centre Les Écureuils à Toulouse'),
        b('Complete the full audio-only simulated B1 inquiry with Director Nadia covering ratios, allergies, trip safety, emergency contacts, hours, and sibling rates.', 'Menez l’appel téléphonique audio B1 complet avec Nadia (directrice) : encadrement, allergies, sorties, urgences, horaires et tarifs.'),
        [['Vous', 'm'], ['Nadia (Directrice)', 'f']],
        [
          [0, { options: ['Allô, bonjour Madame ! Je vous appelle au sujet du centre de loisirs Les Écureuils à Toulouse. Auriez-vous cinq minutes pour répondre à mes questions ?', 'Bonjour ! Est-ce que vous accueillez bien les enfants de cinq à douze ans le mercredi avec du sport et de la cuisine ?', 'Salut Nadia, c’est combien la journée dans ton centre ?'], explain: b('Open politely using vous, name the center, and ask availability without repeating printed age range or activity types.', 'Ouverture formelle au vouvoiement sans redemander l’âge ni les activités déjà imprimées.') }],
          [1, 'Bonjour Monsieur ! Oui, avec grand plaisir, je suis disponible. Souhaitez-vous inscrire un ou plusieurs enfants, et plutôt pour les mercredis ou les vacances ?', 'Hello Sir! Yes, gladly, I am available. Are you looking to register one or several children, and mainly for Wednesdays or holidays?'],
          [0, { options: ['Nous avons deux enfants de six et neuf ans, et nous pensons aux vacances d’été. Pourriez-vous d’abord me préciser le taux d’encadrement et si tous les animateurs ont une formation aux premiers secours ?', 'Nous avons deux enfants ! Est-ce que vous organisez des sorties culturelles le mercredi ?', 'Combien coûtent les ateliers cuisine en plus de l’inscription ?'], explain: b('Answers directly (« deux enfants de six et neuf ans », « vacances d’été ») and checks missing ratio + first-aid certificates.', 'Répond clairement sur les âges et la période puis vérifie taux d’encadrement et diplômes de secourisme.') }],
          [1, 'Nous respectons un ratio d’un animateur pour sept petits chez les six ans, et un pour dix chez les neuf ans, avec un diplôme de secourisme pour toute l’équipe ainsi qu’une assistante sanitaire permanente.', 'We maintain a ratio of one counselor per seven younger ones for six-year-olds, and one per ten for nine-year-olds, with first-aid certification across the entire team plus a permanent health assistant.'],
          [0, { options: ['C’est extrêmement rassurant, merci ! Mon aîné ayant une allergie aux noix, comment gérez-vous les allergies alimentaires à la cantine et les médicaments d’urgence lors des sorties ?', 'Un pour dix chez les neuf ans, d’accord. Et quels jeux sportifs faites-vous exactement ?', 'Est-ce que l’assistante sanitaire vient aussi les mercredis ?'], explain: b('Reacts warmly to the strong team setup, then probes missing allergy management and trip medication protocols.', 'Valorise les garanties puis pose la question précise sur allergies alimentaires et sorties.') }],
          [1, 'Nous établissons un protocole d’accueil individualisé avec trousse d’urgence nominative portée par le responsable à chaque sortie, et notre cuisine prépare des plats garantis sans fruits à coque. En cas d’incident, nous prévenons les secours puis immédiatement la famille sur une ligne directe.', 'We set up an individualized care plan with a labeled emergency kit carried by the lead during every outing, and our kitchen prepares guaranteed nut-free meals. In case of an incident, we alert emergency services and immediately notify the family on a direct line.'],
          [0, { options: ['Autrement dit, une ligne directe reste joignable à tout moment ? Qu’en est-il maintenant des horaires exacts, du tarif hebdomadaire et d’une éventuelle réduction fratrie ?', 'Parfait, pas de noix dans la cuisine, merci beaucoup ! Au revoir !', 'Qui porte la trousse d’urgence pendant les sorties culturelles ?'], explain: b('Uses B1 reformulation on the direct emergency line, then finishes smoothly with hours, weekly rate, and sibling discount!', 'Reformule sur la ligne directe d’urgence puis couvre les derniers points manquants : horaires, tarif et réduction fratrie.') }],
          [1, 'Le centre accueille de sept heures quarante-cinq à dix-huit heures quinze, repas et goûters inclus. La semaine coûte cent quarante euros pour le premier enfant et cent quinze euros pour le second, avec inscription définitive sur place ou par courriel.', 'The center is open from seven forty-five a.m. to six fifteen p.m., meals and snacks included. The week costs one hundred forty euros for the first child and one hundred fifteen euros for the second, with final registration on site or by email.'],
          [0, { options: ['C’est très complet et tout à fait adapté à nos besoins ! Je vous remercie vivement pour votre accueil et je vous envoie le dossier de mes deux enfants dès demain, bonne journée Madame !', 'Okay, cent quarante euros, c’est noté, salut !', 'Est-ce que le goûter de l’après-midi est compris dans le tarif ?'], explain: b('Confirms clearly, expresses warm gratitude, states concrete next step (« dossier dès demain »), and closes gracefully.', 'Confirme avec aisance, remercie chaleureusement et annonce l’envoi du dossier avant de conclure.') }],
        ],
        true,
      ),
      say(
        'C’est très complet et tout à fait adapté à notre famille ! Je vous remercie vivement pour votre disponibilité et je vous transmets le dossier dès demain, bonne journée Madame !',
        b('That is very thorough and completely suited to our family! Thank you warmly for your availability and I will send you the file tomorrow, have a nice day Madam!', 'C’est très complet et tout à fait adapté à notre famille ! Je vous remercie vivement pour votre disponibilité et je vous transmets le dossier dès demain, bonne journée Madame !'),
        { tip: b('Deliver the entire closing with natural warmth and poised B1 rhythm from « C’est très complet » to « bonne journée Madame ! ».', 'Terminez d’une voix assurée et chaleureuse sur « je vous transmets le dossier dès demain, bonne journée Madame ! ». ') },
      ),
    ],
    [
      b('Cover every key safety pillar in childcare/camp calls: Ratios, First Aid, Allergies, Outings, Emergency Contacts, Hours, and Discounts.', 'Couvrez tous les piliers sécurité : Encadrement, Secourisme, Allergies, Sorties, Urgences, Horaires et Réductions.'),
      b('Keep your tone calm and structured (« Comment gérez-vous… ? », « Quelle est votre procédure… ? ») rather than anxious.', 'Gardez toujours un ton calme et structuré (« Comment gérez-vous… ? », « Quelle est votre procédure… ? »).'),
      b('Reformulate emergency protocols and allergies aloud to verify zero ambiguity before finalizing enrollment.', 'Reformulez protocole d’urgence et gestion des allergies avant de confirmer votre inscription.'),
    ],
    [
      ['une trousse d’urgence', b('an emergency medical kit', 'trousse nominative contenant médicaments et ordonnance')],
      ['garanti sans fruits à coque', b('guaranteed nut-free', 'préparé sans noisettes, noix, amandes ni arachides')],
      ['une réduction fratrie', b('a sibling discount', 'tarif réduit pour deux enfants ou plus de la même famille')],
      ['transmettre un dossier', b('to submit / forward a file', 'envoyer les formulaires d’inscription complétés')],
      ['un accueil périscolaire', b('before/after-school care', 'garde encadrée autour de l’école ou le mercredi')],
    ],
  ),
];

export default lessons;
