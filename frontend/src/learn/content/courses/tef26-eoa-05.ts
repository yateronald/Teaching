import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Prepare for TEF Expression Orale Section A (B1) on job postings, internships, and festival volunteering ads. Master polished professional vous calls to inquire about contract type and duration, weekly hours, hybrid remote-work days, onboarding training, compensation and perks, and application timelines.',
    'Préparez l’expression orale section A du TEF (niveau B1) sur les offres d’emploi, stages et missions de bénévolat. Apprenez à mener des appels professionnels au vouvoiement pour vérifier type et durée de contrat, horaires hebdomadaires, télétravail, formation d’accueil, rémunération, avantages et candidature.',
  ),
  outcomes: [
    b('Maintain confident, courteous professional French when calling recruiters or coordinators', 'Adopter un vouvoiement professionnel assuré face à un recruteur ou responsable de mission'),
    b('Ask varied B1 questions on contract length, weekly hours, and hybrid remote-work policies', 'Interroger avec variété sur la durée du contrat, le volume horaire et les jours de télétravail'),
    b('Verify salary/stipends, social perks, onboarding training, and volunteer reimbursements', 'Vérifier rémunération, gratification, avantages sociaux, formation d’accueil et défraiements'),
    b('Clarify application deadlines, interview formats, and starting dates naturally in 5-min calls', 'Clarifier délais de candidature, étapes d’entretien et date d’entrée en poste en 5 minutes'),
  ],
};

const DOC_AD_STAGE_MUSEE: Doc = {
  look: 'ad',
  title: b('Offre de stage : Médiation culturelle - Montréal', 'Offre de stage : Médiation culturelle - Montréal'),
  text: 'STAGE EN MÉDIATION CULTURELLE - Musée des Arts (Montréal).\nAccueil du public, conception de visites guidées et appui aux événements.\nDurée de 4 mois à compter de mai.\nPour plus de renseignements, contactez les ressources humaines.',
};

const DOC_AD_EMPLOI_NANTES: Doc = {
  look: 'ad',
  title: b('Offre d’emploi : Assistant(e) communication verte - Nantes', 'Offre d’emploi : Assistant(e) communication verte - Nantes'),
  text: 'RECHERCHE ASSISTANT(E) COMMUNICATION VERTE - ÉcoLab Nantes.\nEntreprise engagée dans l’économie circulaire, équipe dynamique de 12 personnes.\nGestion des réseaux sociaux et des infolettres partenaires.\nPoste à pourvoir rapidement - Appelez pour plus de précisions.',
};

const DOC_AD_BENEVOLAT_OTTAWA: Doc = {
  look: 'ad',
  title: b('Appel aux bénévoles : Festival francophone d’Ottawa', 'Appel aux bénévoles : Festival francophone d’Ottawa'),
  text: 'BÉNÉVOLES RECHERCHÉS - Festival francophone d’Ottawa.\nAccueil des artistes, billetterie et orientation du public pendant 10 jours en octobre.\nAmbiance conviviale au cœur de la capitale.\nAppelez la coordination avant de soumettre votre candidature.',
};

const DOC_AD_LIBRAIRIE_LYON: Doc = {
  look: 'ad',
  title: b('Offre d’emploi : Conseiller(ère) en librairie - Lyon 2e', 'Offre d’emploi : Conseiller(ère) en librairie - Lyon 2e'),
  text: 'LIBRAIRIE INDÉPENDANTE DU QUAI (Lyon 2e) recrute conseiller(ère).\nRayon littérature contemporaine et jeunesse, clientèle fidèle du quartier.\nTemps partiel ou temps complet envisageable selon profil.\nContactez la direction par téléphone.',
};

const DOC_EXAM_COORD_QUEBEC: Doc = {
  look: 'ad',
  title: b('Annonce type TEF : Chargé(e) de projets communautaires', 'Annonce type TEF : Chargé(e) de projets communautaires'),
  text: 'MAISON DES CITOYENS (Québec) - Chargé(e) de projets communautaires.\nCoordination d’ateliers citoyens, partenariats locaux et infolettre municipale.\nEntrée en fonction souhaitée dès le mois prochain.\nPour toute question sur le poste, appelez le secrétariat.',
};

const C = 'tef26-eoa-05';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eoa-05-l1-contracts-pay-work-schedules', 'tef26-eoa-05-l1-contrats-horaires-et-remuneration'],
    b('Contracts, schedules & compensation on job calls', 'Contrats, horaires et rémunération au téléphone'),
    b('Launch professional B1 phone calls about internships and jobs, covering missing contract length, weekly hours, and pay with tact.', 'Ouvrir un appel professionnel B1 sur un emploi ou stage en vérifiant avec tact durée du contrat, horaires hebdomadaires et rémunération.'),
    [
      b('Open a TEF Section A recruiter call politely without repeating printed task descriptions', 'Ouvrir poliment un appel recruteur en section A sans répéter les missions déjà écrites'),
      b('Distinguish internship stipends (gratification), hourly wages, and fixed vs permanent contracts', 'Distinguer gratification de stage, salaire horaire, contrat déterminé et poste permanent'),
      b('Ask politely about pay and weekly schedules without sounding solely money-focused first', 'Interroger avec tact sur la rémunération et les horaires sans paraître centré uniquement sur l’argent'),
    ],
    12,
    [
      exam(
        b('TEF EO Section A (B1): Calling About Jobs & Internships', 'TEF EO Section A (B1) : offres d’emploi et stages'),
        b(
          'In **TEF Section A**, calling an HR coordinator or shop manager tests your **professional register** at **B1**. In **5 minutes**, ask ~**10 varied formal questions** covering missing workplace facts: **contract type & length**, **weekly schedule & weekend work**, **hybrid remote days**, **onboarding training**, **pay & perks**, and **application process**.',
          'En **section A du TEF**, appeler un recruteur ou une association évalue votre **registre professionnel B1**. En **5 minutes**, posez environ **10 questions formelles variées** sur les détails absents : **type et durée du contrat**, **horaires hebdomadaires**, **télétravail**, **formation d’accueil**, **rémunération et avantages**, et **étapes de candidature**.',
        ),
      ),
      card(
        b('Professional tone when asking about pay & hours', 'Tact professionnel pour aborder salaire et horaires'),
        b(
          'Start with role logistics (**schedule, contract, duties**) before probing pay or stipend politely with **Pourriez-vous me préciser…** or **Quelle est…** :',
          'Commencez par l’organisation du poste (**horaires, contrat**) avant d’aborder salaire ou gratification avec **Pourriez-vous me préciser…** :',
        ),
        {
          ex: [
            ['Quel serait le volume horaire hebdomadaire pour ce stage, et travaille-t-on parfois le week-end ?', b('What would the weekly hour load be for this internship, and does one sometimes work weekends?', 'Emploie le conditionnel professionnel « serait » et vérifie le week-end.')],
            ['Pourriez-vous m’indiquer si ce stage prévoit une gratification mensuelle ou un remboursement des transports ?', b('Could you let me know whether this internship provides a monthly stipend or transit reimbursement?', 'Aborde l’argent avec tact.')],
            ['Le poste est-il proposé en contrat permanent ou pour une durée déterminée ?', b('Is the position offered as a permanent contract or for a fixed term?', 'Vérifie la nature exacte du contrat.')],
          ],
        },
      ),
      flash(
        b('Essential B1 workplace & internship vocabulary', 'Vocabulaire B1 de l’emploi et des stages'),
        [
          ['le volume horaire', b('the weekly working hours', 'nombre d’heures travaillées par semaine')],
          ['une gratification de stage', b('an internship stipend / allowance', 'indemnité versée chaque mois à un stagiaire')],
          ['un poste permanent', b('a permanent job position (CDI)', 'emploi sans date de fin fixée à l’avance')],
          ['un contrat temporaire', b('a fixed-term contract (CDD)', 'contrat prévu pour une durée limitée précise')],
          ['à pourvoir rapidement', b('available to fill immediately', 'poste qui doit commencer très bientôt')],
          ['les ressources humaines', b('human resources (HR)', 'service gérant recrutement, contrats et paie')],
        ],
      ),
      doc(
        DOC_AD_STAGE_MUSEE,
        b('Inspect this Montréal museum internship ad. Which two questions probe critical MISSING workplace facts?', 'Analysez cette offre de stage à Montréal. Quelles deux questions portent sur des informations manquantes clés ?'),
        [
          b('What are the weekly hours including weekends, and is the internship paid with a monthly stipend?', 'Quel est le volume horaire hebdomadaire avec week-ends éventuels, et le stage est-il rémunéré ?'),
          b('How many months does the internship last and when does it begin?', 'Combien de mois dure ce stage et à partir de quel mois commence-t-il ?'),
          b('What duties are involved in cultural mediation at the museum?', 'Quelles missions de médiation culturelle sont prévues au musée ?'),
          b('Which department should candidates contact for information?', 'Quel service faut-il contacter pour obtenir des renseignements ?'),
        ],
        {
          timer: 35,
          explain: b('4-month duration, May start, public welcome/tours/events, and HR contact are already written; weekly schedule, weekend shifts, pay, and deadline are missing!', 'Durée de 4 mois, début en mai, missions et contact RH sont déjà précisés ; horaires, week-end et rémunération manquent.'),
        },
      ),
      hear(
        'Le stage se déroule sur trente-cinq heures par semaine, du mardi au samedi, avec une gratification mensuelle de neuf cents dollars et la carte de transport prise en charge à cinquante pour cent.',
        b('What exact schedule and compensation details did HR just share?', 'Quels horaires et avantages précis le service RH vient-il d’annoncer ?'),
        [
          b('35 hours/week Tuesday to Saturday, 900 dollars monthly stipend, and 50% transit pass coverage', 'Trente-cinq heures du mardi au samedi, gratification de neuf cents dollars par mois et moitié du transport payée'),
          b('35 hours Monday to Friday with an unpaid internship and free museum meals', 'Trente-cinq heures du lundi au vendredi, stage non rémunéré avec repas gratuits'),
          b('25 hours Tuesday to Saturday for 900 dollars total over four months', 'Vingt-cinq heures du mardi au samedi pour neuf cents dollars sur quatre mois'),
          b('Full transit coverage and double pay on Saturdays for 40 hours/week', 'Transport payé à cent pour cent et salaire doublé le samedi pour quarante heures'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Catch « du mardi au samedi » (includes Saturday!), « neuf cents dollars », and « prise en charge à cinquante pour cent » (50% covered).', 'Repérez « du mardi au samedi », « neuf cents dollars » et « prise en charge à cinquante pour cent ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Allô, bonjour Madame ! Je vous appelle au sujet de votre offre de stage au Musée des Arts. Auriez-vous quelques minutes pour me préciser les horaires et les modalités de candidature ?', 'Allô, bonjour Madame ! Je vous appelle au sujet de votre offre de stage au Musée des Arts. Auriez-vous quelques minutes pour me préciser les horaires et les modalités de candidature ?'),
          b('Allô ! Vous payez combien par heure pour votre stage en mai ?', 'Allô ! Vous payez combien par heure pour votre stage en mai ?'),
          b('Bonjour, est-ce que je vais bien faire des visites guidées pendant quatre mois ?', 'Bonjour, est-ce que je vais bien faire des visites guidées pendant quatre mois ?'),
          b('Salut, je peux commencer lundi prochain comme stagiaire ?', 'Salut, je peux commencer lundi prochain comme stagiaire ?'),
        ],
        {
          fr: 'Quelle ouverture d’appel projette le meilleur professionnalisme face aux ressources humaines ?',
          explain: b('Polite greeting + exact role reference + conditional request focusing smoothly on schedule and application process first.', 'Accueil soigné, mention précise de l’offre et demande polie centrée d’abord sur horaires et candidature.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Le poste est-il à temps plein ?', b('Is the position full-time?', 'Vérifie si le contrat couvre trente-cinq ou quarante heures.')],
          ['Prévoit-on un travail le week-end ?', b('Is weekend work scheduled?', 'Vérifie s’il faut travailler le samedi ou le dimanche.')],
          ['Une gratification est-elle prévue ?', b('Is an internship stipend provided?', 'Demande avec tact si le stagiaire est rémunéré.')],
          ['Quelle est la durée du contrat ?', b('What is the length of the contract?', 'Précise le nombre de mois ou le caractère permanent.')],
          ['Pris en charge à cinquante pour cent', b('Fifty percent covered / reimbursed', 'Moitié des frais de transport remboursée par l’employeur.')],
        ],
      ),
      gap(
        P.completeText,
        'Quel serait le ___ horaire hebdomadaire pour ce poste ? Et pourriez-vous m’indiquer si une ___ mensuelle est ___ pour les stagiaires ?',
        [['volume'], ['gratification'], ['prévue']],
        {
          choices: [
            ['volume', 'budget', 'contrat'],
            ['gratification', 'candidature', 'formation'],
            ['prévue', 'prévu', 'ouvert'],
          ],
          explain: b('Professional collocation « volume horaire hebdomadaire », feminine « une gratification », and feminine agreement « prévue ».', 'Expressions justes : volume horaire hebdomadaire, une gratification mensuelle prévue.'),
        },
      ),
      ord(
        P.order,
        'Pourriez-vous me préciser si ce stage prévoit une gratification mensuelle ?',
        {
          tr: b('Could you specify whether this internship provides a monthly stipend?', 'Pourriez-vous me préciser si ce stage prévoit une gratification mensuelle ?'),
          extra: ['est-ce'],
          explain: b('Conditional « Pourriez-vous me préciser » + « si ce stage prévoit » + « une gratification mensuelle ? ».', 'Formule polie sans « est-ce » : Pourriez-vous me préciser + si + sujet + verbe.'),
        },
      ),
      conj(
        'prévoir',
        b('Present tense (essential for job ads: Le contrat prévoit-il du télétravail ?)', 'Présent (vérifier ce que le poste prévoit : télétravail, primes, week-ends)'),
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
          explain: b('Use « Le contrat prévoit-il… ? » and « Prévoyez-vous des astreintes le week-end ? » smoothly in workplace calls.', 'Très fréquent au recrutement : « Le poste prévoit-il… ? » ou « Prévoyez-vous… ? ».'),
        },
      ),
      say(
        'Allô, bonjour Madame ! Je vous appelle au sujet du stage au musée, et j’aimerais connaître le volume horaire hebdomadaire ainsi que le déroulement de l’accueil.',
        b('Hello Madam! I am calling about the museum internship, and I would like to know the weekly hours as well as how onboarding works.', 'Allô, bonjour Madame ! Je vous appelle au sujet du stage au musée, et j’aimerais connaître le volume horaire hebdomadaire ainsi que le déroulement de l’accueil.'),
        { tip: b('Keep a confident, courteous business tone across « volume horaire hebdomadaire » without rushing.', 'Gardez un débit professionnel et posé sur « volume horaire hebdomadaire ». ') },
      ),
    ],
    [
      b('Start job calls with schedule and role logistics before asking tactfully about salary or internship stipends.', 'Commencez par horaires et organisation du contrat avant d’aborder salaire ou gratification avec tact.'),
      b('Check whether work includes Saturdays (« du mardi au samedi ») or flexible evening shifts.', 'Vérifiez toujours les jours précis travaillés, notamment les samedis ou soirs d’événements.'),
      b('Use « Le contrat prévoit-il… ? » and « Pourriez-vous me préciser si… ? » to maintain natural B1 polish.', 'Employez « Le contrat prévoit-il… ? » et « Pourriez-vous me préciser si… ? » pour rester dans un bon registre B1.'),
    ],
    [
      ['le volume horaire', b('weekly working hours', 'nombre d’heures travaillées par semaine')],
      ['une gratification', b('an internship stipend', 'indemnité mensuelle versée pendant un stage')],
      ['à pourvoir', b('open / to be filled (a job)', 'poste vacant disponible pour un recrutement')],
      ['être pris en charge', b('to be covered / reimbursed', 'être payé en partie ou en totalité par l’employeur')],
      ['les modalités (f. pl.)', b('terms / procedures', 'conditions pratiques pour postuler ou travailler')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eoa-05-l2-remote-work-training-perks', 'tef26-eoa-05-l2-teletravail-formation-avantages'],
    b('Remote days, onboarding training & workplace perks', 'Télétravail, formation d’accueil et avantages sociaux'),
    b('Inquire skillfully about hybrid remote-work days, onboarding training, meal vouchers, and trial periods while avoiding tone traps.', 'Interroger avec nuance sur les jours de télétravail, la formation d’accueil, les avantages sociaux et la période d’essai sans faux pas.'),
    [
      b('Avoid workplace call traps: sounding demanding about remote work or skipping onboarding questions', 'Éviter les faux pas au téléphone : exiger du télétravail d’emblée ou négliger la formation d’accueil'),
      b('Verify hybrid remote days (télétravail hybride), meal/transit perks, and training support cleanly', 'Vérifier télétravail hybride, avantages sociaux (repas, transport) et formation d’intégration'),
      b('Use varied B1 indirect and conditional structures for career-oriented questions', 'Utiliser des tournures B1 variées pour poser des questions professionnelles pertinentes'),
    ],
    12,
    [
      trap(
        b('B1 Job-Call Trap: Demanding Perks Instead of Probing Organization', 'Piège B1 : exiger des avantages au lieu de s’informer'),
        b(
          'Asking *Combien de jours de télétravail j’aurai ?* sounds presumptuous before getting hired. Instead, frame it constructively: **Le poste autorise-t-il quelques jours de télétravail après la période d’intégration ?** Similarly, never say *Vous formez ou je dois tout savoir ?* -> ask **Une formation d’accueil est-elle prévue à la prise de poste ?**',
          'Demander *Combien de jours de télétravail j’aurai ?* paraît trop direct avant l’entretien. Préférez une tournure constructive : **Le poste permet-il quelques jours de télétravail après l’intégration ?** De même, demandez avec professionnalisme : **Une formation d’accueil est-elle assurée à la prise de poste ?**',
        ),
      ),
      tip(
        b('Four high-value B1 career questions recruiters love hearing', 'Quatre questions B1 très appréciées par les recruteurs'),
        b(
          'Asking thoughtful organization questions makes you sound motivated and mature: **1. Onboarding**: *Une période de formation est-elle prévue lors des premières semaines ?* **2. Hybrid policy**: *Comment s’organise la répartition entre présentiel et télétravail ?* **3. Perks**: *Quels avantages sociaux l’entreprise propose-t-elle (titres-restaurant, transport, mutuelle) ?* **4. Probation**: *Quelle est la durée de la période d’essai ?*',
          'Poser des questions d’organisation montre votre sérieux : **1. Intégration** : *Une formation d’accueil est-elle prévue à l’arrivée ?* **2. Hybride** : *Comment s’organise l’équilibre entre présentiel et télétravail ?* **3. Avantages** : *Quels avantages sociaux complètent la rémunération ?* **4. Période d’essai** : *Quelle est la durée de la période d’essai ?*',
        ),
      ),
      flash(
        b('Remote work, training & benefits vocabulary', 'Télétravail, formation et avantages'),
        [
          ['le télétravail hybride', b('hybrid remote work', 'alternance entre travail au bureau et depuis la maison')],
          ['en présentiel', b('on-site / in person at the office', 'sur place dans les locaux de l’entreprise')],
          ['une formation d’accueil', b('onboarding training', 'accompagnement organisé pour apprendre les outils internes')],
          ['la période d’essai', b('probation / trial period', 'première phase du contrat permettant à chacun d’évaluer le poste')],
          ['les avantages sociaux', b('employee benefits / perks', 'titres-restaurant, mutuelle santé, primes ou transport')],
          ['la prise de poste', b('start date / taking up the role', 'jour où l’employé commence officiellement')],
        ],
      ),
      doc(
        DOC_AD_EMPLOI_NANTES,
        b('Review this Nantes green-communications job posting. Which missing details matter most for a B1 call?', 'Relisez cette annonce d’assistant(e) à Nantes. Quelles informations manquantes sont essentielles au niveau B1 ?'),
        [
          b('Contract type, salary bracket, hybrid remote-work days, onboarding training, and perks', 'Nature du contrat, fourchette salariale, jours de télétravail, formation d’accueil et avantages'),
          b('How many employees work in the ÉcoLab Nantes team', 'Combien de personnes travaillent dans l’équipe d’ÉcoLab Nantes'),
          b('Whether the company works in the circular economy', 'Si l’entreprise est engagée dans l’économie circulaire'),
          b('Whether duties involve social media and partner newsletters', 'Si le poste inclut la gestion des réseaux sociaux et infolettres'),
        ],
        {
          timer: 35,
          explain: b('Team size (12), circular economy focus, and social-media/newsletter duties are already in the ad; contract type, pay, remote days, training, and perks are missing!', 'L’équipe de 12 personnes, l’économie circulaire et les missions sont déjà écrites ; contrat, salaire, télétravail, formation et avantages manquent.'),
        },
      ),
      hear(
        'C’est d’abord un contrat temporaire de six mois renouvelable, avec trente-cinq heures hebdomadaires et deux jours de télétravail par semaine une fois la formation interne terminée.',
        b('When does the hybrid remote-work arrangement begin for this Nantes position?', 'À partir de quand les deux jours de télétravail deviennent-ils accessibles ?'),
        [
          b('Once the initial internal onboarding training is completed, within a renewable 6-month contract', 'Une fois la formation interne terminée, dans le cadre d’un contrat de six mois renouvelable'),
          b('From the very first day, alongside full-time permanent status immediately', 'Dès le tout premier jour, avec un contrat permanent immédiat'),
          b('Only after six months when the contract ends', 'Seulement au bout de six mois après la fin du contrat'),
          b('Remote work is forbidden because all 35 hours are spent on site', 'Le télétravail est interdit car les trente-cinq heures sont en présentiel'),
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('Listen for « une fois la formation interne terminée » (once internal training is finished) + « contrat temporaire de six mois renouvelable ».', 'Repérez la condition « une fois la formation interne terminée » et le contrat de six mois renouvelable.'),
        },
      ),
      mc(
        P.best,
        [
          b('Comment s’organise la répartition entre présentiel et télétravail, et une formation d’intégration est-elle prévue au démarrage ?', 'Comment s’organise la répartition entre présentiel et télétravail, et une formation d’intégration est-elle prévue au démarrage ?'),
          b('Tu donnes combien de jours de télétravail dès la première semaine ?', 'Tu donnes combien de jours de télétravail dès la première semaine ?'),
          b('Est-ce qu’il faut travailler dur ou vous formez tout le monde ?', 'Est-ce qu’il faut travailler dur ou vous formez tout le monde ?'),
          b('Pourriez-vous me dire comment s’organise-t-elle la formation interne ?', 'Pourriez-vous me dire comment s’organise-t-elle la formation interne ?'),
        ],
        {
          fr: 'Quelle question aborde télétravail et formation avec le ton le plus constructif et naturel ?',
          explain: b('Open-ended « Comment s’organise… » frames remote work collaboratively, paired cleanly with « une formation d’intégration est-elle prévue… ? ».', 'Formule collaborative « Comment s’organise… » associée à une inversion claire sur la formation.'),
        },
      ),
      sort(
        b('Sort each sentence: Polished B1 Professional Question vs Workplace Call Trap.', 'Classez chaque phrase : Question professionnelle B1 ou Maladresse à éviter.'),
        [b('Polished B1 recruiter question', 'Question professionnelle B1'), b('Trap to avoid', 'Maladresse à éviter')],
        [
          ['Quels avantages sociaux complètent la rémunération de base ?', 0],
          ['Combien de jours tu me laisses rester chez moi par semaine ?', 1],
          ['Une période de formation est-elle assurée sur vos logiciels internes ?', 0],
          ['J’aimerais savoir avez-vous des titres-restaurant pour manger ?', 1],
          ['Quelle est la durée de la période d’essai pour ce contrat ?', 0],
          ['Vous payez plus que le salaire minimum, au moins ?', 1],
        ],
      ),
      gap(
        P.completeText,
        'Comment ___ la répartition entre présentiel et télétravail ? Et une formation d’accueil est-elle ___ lors de la ___ de poste ?',
        [['s’organise'], ['assurée'], ['prise']],
        {
          choices: [
            ['s’organise', 's’organisent', 'prévoir'],
            ['assurée', 'assuré', 'hybride'],
            ['prise', 'durée', 'prime'],
          ],
          explain: b('Singular reflexive « s’organise » (la répartition), feminine « assurée » (une formation), and workplace idiom « prise de poste ».', 'Singulier « s’organise », accord féminin « formation assurée » et expression « prise de poste ».'),
        },
      ),
      ord(
        P.order,
        'Une formation d’accueil est-elle prévue lors des premières semaines ?',
        {
          tr: b('Is onboarding training planned during the first weeks?', 'Une formation d’accueil est-elle prévue lors des premières semaines ?'),
          extra: ['est-ce'],
          explain: b('Noun inversion « Une formation d’accueil est-elle prévue » + time phrase « lors des premières semaines ? ».', 'Inversion nominale « Une formation d’accueil est-elle prévue » + « lors des premières semaines ? ».'),
        },
      ),
      conj(
        'bénéficier',
        b('Present tense (formal verb: bénéficier de avantages, formation, congés)', 'Présent (verbe soutenu : bénéficier de titres-restaurant, congés, formation)'),
        [
          ['je', 'bénéficie'],
          ['tu', 'bénéficies'],
          ['il / elle / on', 'bénéficie'],
          ['nous', 'bénéficions'],
          ['vous', 'bénéficiez'],
          ['ils / elles', 'bénéficient'],
        ],
        {
          given: [0, 3],
          explain: b('Always paired with preposition « de »: « Les employés bénéficient-ils de titres-restaurant ou d’une mutuelle ? ».', 'Toujours suivi de « de » : « Les salariés bénéficient-ils d’avantages sociaux ? ».'),
        },
      ),
      say(
        'Comment s’organise l’équilibre entre présentiel et télétravail, et une formation d’accueil est-elle prévue lors de la prise de poste ?',
        b('How is the balance between on-site and remote work organized, and is onboarding training planned upon starting the role?', 'Comment s’organise l’équilibre entre présentiel et télétravail, et une formation d’accueil est-elle prévue lors de la prise de poste ?'),
        { tip: b('Keep « l’équilibre entre présentiel et télétravail » clear and steady without tripping on « présentiel ».', 'Articulez nettement « présentiel et télétravail » puis marquez une courte pause avant « et une formation ». ') },
      ),
    ],
    [
      b('Frame remote-work questions neutrally (« Comment s’organise la répartition entre présentiel et télétravail ? »).', 'Posez la question du télétravail de façon constructive (« Comment s’organise la répartition… ? »).'),
      b('Ask about onboarding training (« formation d’accueil ») and probation period (« période d’essai ») to signal reliability.', 'Interroger sur la formation d’accueil et la période d’essai montre votre maturité professionnelle.'),
      b('Use « bénéficier de » to ask cleanly about meal vouchers, transit coverage, health insurance, or extra leave.', 'Employez « bénéficier de » pour vérifier titres-restaurant, mutuelle santé, transport ou congés.'),
    ],
    [
      ['le présentiel', b('on-site office attendance', 'travail effectué physiquement dans les locaux')],
      ['la prise de poste', b('starting a new job', 'moment de l’entrée en fonction')],
      ['la période d’essai', b('probationary period', 'durée initiale de validation d’un contrat')],
      ['bénéficier de', b('to benefit from / receive (a perk)', 'profiter d’un avantage ou d’un droit')],
      ['les avantages sociaux', b('employee benefits', 'aides complémentaires au salaire (repas, santé, transport)')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eoa-05-l3-live-call-ottawa-volunteering', 'tef26-eoa-05-l3-appel-benevolat-ottawa'],
    b('Live phone simulation: Ottawa festival volunteering', 'Appel simulé : bénévolat au festival d’Ottawa'),
    b('Lead an audio-only phone call for a bilingual festival volunteer role, checking shift length, training, meals, and reimbursement.', 'Mener un appel audio pour une mission de bénévolat au festival d’Ottawa en vérifiant créneaux, formation, repas et défraiement.'),
    [
      b('Adapt formal B1 inquiry language to non-profit and festival volunteering contexts', 'Adapter vos questions B1 formelles aux missions de bénévolat et d’événementiel'),
      b('Verify minimum shift commitment, pre-festival training, meals/passes, and expense coverage in an audio call', 'Vérifier nombre d’heures minimal, formation préalable, repas ou laissez-passer et défraiement en appel audio'),
      b('Confirm understanding aloud and practice accurate workplace dictation', 'Reformuler pour confirmer l’organisation et écrire une question professionnelle sous dictée'),
    ],
    13,
    [
      card(
        b('Volunteering calls: don’t confuse perks & reimbursements with salary', 'Bénévolat : distinguer défraiement et rémunération'),
        b(
          'Volunteer missions are unpaid by definition, so never ask *Quel est le salaire ?*! Instead, ask politely about **time commitment**, **training**, **reimbursement (*défraiement*)**, **meals/passes**, and **certificates (*attestation de bénévolat*)**:',
          'Une mission bénévole n’est pas salariée : ne demandez jamais *Quel est le salaire ?* ! Interrogez plutôt sur l’**engagement horaire**, la **formation préalable**, le **défraiement**, les **repas ou accès** et l’**attestation** :',
        ),
        {
          ex: [
            ['Quel engagement horaire minimal demandez-vous sur les dix jours du festival ?', b('What minimum hour commitment do you ask for over the ten festival days?', 'Vérifie la disponibilité attendue.')],
            ['Les frais de transport ou les repas sont-ils pris en charge pendant les quarts de travail ?', b('Are transit costs or meals covered during shifts?', 'Vérifie les avantages et défraiements sans demander un salaire.')],
            ['Délivrez-vous une attestation d’expérience bénévole à l’issue de l’événement ?', b('Do you issue a volunteer experience certificate at the end of the event?', 'Utile pour un CV ou dossier universitaire.')],
          ],
        },
      ),
      doc(
        DOC_AD_BENEVOLAT_OTTAWA,
        b('Inspect this Ottawa francophone festival volunteer ad. Which set covers ONLY missing facts you must ask by phone?', 'Observez l’appel aux bénévoles du festival d’Ottawa. Quelle option ne contient que des informations manquantes ?'),
        [
          b('Minimum required hours, shift flexibility, mandatory training date, meals/transit coverage, and French/English needs', 'Engagement minimal en heures, souplesse des horaires, formation préalable, repas/transport et niveau bilingue requis'),
          b('How many days the festival runs in October and which city hosts it', 'Combien de jours dure le festival en octobre et dans quelle ville il se tient'),
          b('Whether duties include greeting artists, ticketing, and guiding attendees', 'Si les tâches couvrent accueil des artistes, billetterie et orientation du public'),
          b('Whether applicants should phone the coordination desk before applying', 'S’il faut appeler la coordination avant de déposer sa candidature'),
        ],
        {
          timer: 35,
          explain: b('10 days in October, Ottawa, duties (artists/tickets/orientation), and calling coordination are stated; hours, training, perks, languages, and certificate are missing!', 'Durée de 10 jours, octobre, Ottawa, tâches et appel préalable sont déjà mentionnés ; heures, formation, repas et langues manquent.'),
        },
      ),
      dlg(
        b('Audio phone call: calling the Ottawa festival coordination desk', 'Appel téléphonique : coordination des bénévoles à Ottawa'),
        b('Listen carefully to Marc-Antoine at the coordination desk and pick the sharpest B1 question or reaction at each turn.', 'Écoutez Marc-Antoine à la coordination et choisissez la réplique B1 la plus juste à chaque étape.'),
        [['Vous', 'f'], ['Marc-Antoine', 'm']],
        [
          [0, { options: ['Allô, bonjour Monsieur ! Je vous appelle au sujet de l’appel aux bénévoles pour le festival d’Ottawa. Auriez-vous un court moment pour m’éclairer sur l’organisation ?', 'Bonjour ! Est-ce que le festival dure bien dix jours en octobre avec accueil des artistes et billetterie ?', 'Salut Marc-Antoine, tu payes combien de l’heure pour aider au festival ?'], explain: b('Open professionally, avoid repeating the 10 days/duties in the ad, and never ask for hourly pay on a volunteer posting!', 'Ouverture polie au vouvoiement sans redemander les dix jours ni parler de salaire pour du bénévolat.') }],
          [1, 'Bonjour Madame ! Oui, avec grand plaisir, je suis disponible. Avez-vous déjà fait du bénévolat culturel ou cherchez-vous d’abord des détails sur les horaires ?', 'Hello Madam! Yes, gladly, I am available. Have you volunteered at cultural events before or are you looking for schedule details first?'],
          [0, { options: ['J’ai déjà aidé lors de salons littéraires, et je souhaiterais connaître l’engagement horaire minimal demandé ainsi que la répartition des quarts de travail.', 'Oui, j’adore la musique ! Est-ce que l’ambiance est vraiment conviviale ?', 'Combien de jours en octobre dure votre événement exactement ?'], explain: b('Answers his question briefly (« salons littéraires ») and asks missing minimum hours and shift schedule smoothly.', 'Répond brièvement sur son expérience puis interroge sur l’engagement minimal et les quarts de travail.') }],
          [1, 'Nous demandons un minimum de douze heures réparties sur trois créneaux de quatre heures, en journée ou en soirée selon vos disponibilités. Une séance d’accueil obligatoire a lieu une semaine avant l’ouverture.', 'We ask for a minimum of twelve hours spread across three four-hour shifts, daytime or evening depending on your availability. A mandatory onboarding session takes place one week before opening.'],
          [0, { options: ['Douze heures réparties selon mes disponibilités, c’est très souple ! Et concernant les repas ou le transport en commun, un défraiement est-il prévu ?', 'Une semaine avant ! Est-ce que je dois payer pour assister à la séance d’accueil ?', 'Pourquoi demandez-vous douze heures minimum ?'], explain: b('Reacts positively to the flexibility, then probes meals and transit coverage with accurate vocabulary (« un défraiement »).', 'Valorise la souplesse horaire puis vérifie repas et transport avec le terme précis « défraiement ». ') }],
          [1, 'Oui, chaque quart donne droit à un repas chaud offert sur place, à des titres d’autobus pour le trajet et à un laissez-passer complet pour les spectacles hors service.', 'Yes, each shift entitles you to a free hot meal on site, bus tickets for your commute, and a full pass for shows while off duty.'],
          [0, { options: ['C’est vraiment généreux, merci ! Faut-il maîtriser l’anglais en plus du français pour la billetterie, et comment soumettre ma candidature ?', 'Super ! Je veux juste les laissez-passer gratuits, au revoir !', 'Est-ce que le repas chaud est servi pendant les spectacles ?'], explain: b('Reacts warmly and closes with two essential missing checks: language requirement and application steps.', 'Réagit avec enthousiasme puis vérifie les langues exigées et la marche à suivre pour postuler.') }],
        ],
        true,
      ),
      hear(
        'La formation préalable dure environ deux heures le samedi matin, et chaque participant reçoit un chandail officiel ainsi qu’une attestation signée à la fin du festival.',
        b('What does every volunteer receive in connection with the festival?', 'Que reçoit chaque bénévole dans le cadre du festival ?'),
        [
          b('Two-hour Saturday morning training, an official shirt, and a signed certificate afterward', 'Une formation de deux heures le samedi matin, un chandail officiel et une attestation signée à la fin'),
          b('Two days of paid weekend training and a cash bonus afterward', 'Deux jours de formation payée et une prime en argent à la fin'),
          b('An official shirt only if they work twenty hours on Saturday', 'Un chandail officiel seulement s’ils travaillent vingt heures le samedi'),
          b('A signed employment contract for the month of November', 'Un contrat de travail signé pour le mois de novembre'),
        ],
        {
          voice: 'm2',
          timer: 30,
          explain: b('Listen for « deux heures le samedi matin », « chandail officiel » (official shirt in Canadian French), and « attestation signée ».', 'Repérez « deux heures le samedi matin », « chandail officiel » et « attestation signée ».'),
        },
      ),
      dict(
        'Les frais de transport et les repas sont-ils pris en charge pendant nos créneaux ?',
        {
          voice: 'f',
          hint: b('Watch plural « sont-ils pris en charge » and « créneaux » ending in -x.', 'Attention à « sont-ils pris en charge » et au -x final de « créneaux ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Délivrez-vous une attestation de bénévolat à l’issue du festival, et quel niveau d’anglais est souhaité pour l’accueil ?', 'Délivrez-vous une attestation de bénévolat à l’issue du festival, et quel niveau d’anglais est souhaité pour l’accueil ?'),
          b('Tu donnes un papier à la fin pour dire que j’ai bossé gratuitement ?', 'Tu donnes un papier à la fin pour dire que j’ai bossé gratuitement ?'),
          b('Est-ce qu’on parle que français ou est-ce que c’est obligatoire de parler anglais vite ?', 'Est-ce qu’on parle que français ou est-ce que c’est obligatoire de parler anglais vite ?'),
          b('Combien d’argent recevons-nous en attestation à la fin ?', 'Combien d’argent recevons-nous en attestation à la fin ?'),
        ],
        {
          fr: 'Comment demander poliment un justificatif d’expérience bénévole et le niveau linguistique attendu ?',
          explain: b('Formal verb « Délivrez-vous » + « une attestation de bénévolat » + polite check on language level (« quel niveau d’anglais est souhaité »).', 'Verbe précis « Délivrez-vous », expression « attestation de bénévolat » et question claire sur la langue attendue.'),
        },
      ),
      sort(
        b('Sort each question into: Time & Shifts, Training & Languages, or Perks & Application.', 'Classez chaque question selon son thème : Temps et créneaux, Formation et langues, ou Avantages et candidature.'),
        [b('Time & shifts', 'Temps et créneaux'), b('Training & skills', 'Formation et langues'), b('Perks & application', 'Avantages et candidature')],
        [
          ['Quel engagement horaire minimal attendez-vous durant le festival ?', 0],
          ['Une séance de préparation est-elle organisée avant l’ouverture ?', 1],
          ['Un défraiement ou des repas sont-ils prévus pour les bénévoles ?', 2],
          ['Peut-on choisir ses quarts de travail selon ses disponibilités ?', 0],
          ['La maîtrise des deux langues est-elle exigée pour l’accueil ?', 1],
          ['Jusqu’à quelle date peut-on déposer le formulaire de candidature ?', 2],
        ],
      ),
      gap(
        P.completeText,
        'Quel ___ horaire minimal demandez-vous ? Et une séance de ___ obligatoire est-elle prévue avant le ___ du festival ?',
        [['engagement'], ['formation'], ['début']],
        {
          choices: [
            ['engagement', 'salaire', 'contrat'],
            ['formation', 'billetterie', 'attestation'],
            ['début', 'bénévole', 'repas'],
          ],
          explain: b('Collocations: « engagement horaire minimal », « séance de formation obligatoire », « avant le début du festival ».', 'Associations justes : engagement horaire minimal, séance de formation obligatoire, avant le début.'),
        },
      ),
      ord(
        P.order,
        'Délivrez-vous une attestation officielle à l’issue de la mission ?',
        {
          tr: b('Do you issue an official certificate at the end of the assignment?', 'Délivrez-vous une attestation officielle à l’issue de la mission ?'),
          extra: ['est-ce'],
          explain: b('Inversion « Délivrez-vous » + « une attestation officielle » + formal time phrase « à l’issue de la mission ? ».', 'Inversion directe « Délivrez-vous » + « à l’issue de la mission ? » sans « est-ce ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['Un quart de travail', b('A scheduled shift (Canada)', 'Créneau horaire attribué pendant un événement.')],
          ['Un défraiement', b('Expense reimbursement', 'Remboursement des frais de transport ou de repas.')],
          ['À l’issue du festival', b('At the end of the festival', 'Juste après la fin de l’événement.')],
          ['Hors service', b('Off duty / between shifts', 'En dehors de ses heures de présence demandées.')],
          ['Une attestation signée', b('A signed certificate / proof', 'Document officiel prouvant l’expérience effectuée.')],
        ],
      ),
      say(
        'Douze heures réparties selon nos disponibilités, c’est très souple ! Et les frais de transport sont-ils pris en charge pendant l’événement ?',
        b('Twelve hours spread according to our availability is very flexible! And are transit expenses covered during the event?', 'Douze heures réparties selon nos disponibilités, c’est très souple ! Et les frais de transport sont-ils pris en charge pendant l’événement ?'),
        { tip: b('Keep a warm, positive lift on « c’est très souple ! » before smoothly asking the transit follow-up.', 'Faites ressortir l’enthousiasme sur « c’est très souple ! » puis posez nettement la question finale.') },
      ),
    ],
    [
      b('Never ask about salary on volunteer postings; ask about time commitment, shifts, training, perks, and certificates.', 'Ne demandez jamais de salaire pour du bénévolat ; interrogez sur engagement horaire, formation, défraiement et attestation.'),
      b('Use accurate Francophone terms: « quart de travail » (Canada), « défraiement », « à l’issue de », « prise en charge ».', 'Employez le vocabulaire précis : « quart de travail », « défraiement », « à l’issue de », « prise en charge ».'),
      b('Always check language requirements and application deadlines at the end of a volunteer call.', 'Pensez à vérifier niveau de langue attendu et date limite avant de conclure l’appel.'),
    ],
    [
      ['un quart de travail', b('a work shift (Canadian French)', 'période définie durant laquelle on assure sa mission')],
      ['un défraiement', b('expense reimbursement', 'remboursement des dépenses engagées (transport, repas)')],
      ['une attestation', b('a certificate / written proof', 'document officiel confirmant un stage ou bénévolat')],
      ['à l’issue de', b('at the close / end of', 'expression soutenue signifiant « à la fin de »')],
      ['l’engagement horaire', b('time / hour commitment', 'nombre d’heures minimal attendu')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eoa-05-l4-application-steps-10-questions', 'tef26-eoa-05-l4-candidature-et-10-questions'],
    b('Recruitment steps, edge cases & hitting 10 questions', 'Étapes de recrutement, imprévus et cap des 10 questions'),
    b('Inquire about application formats, interview stages, part-time flexibility, and Sunday openings in a Lyon bookshop call.', 'Interroger sur dossier de candidature, entretiens, souplesse temps partiel et travail le week-end auprès d’une librairie lyonnaise.'),
    [
      b('Use a 5-pillar career checklist to produce ~10 distinct B1 questions on any job ad', 'Appliquer la grille emploi en 5 axes pour poser environ 10 questions B1 sur toute annonce'),
      b('Verify application process, required portfolio/references, interview stages, and start dates smoothly', 'Vérifier modalités de candidature, références, étapes d’entretien et date de début avec fluidité'),
      b('React calmly when a job requires Saturday shifts or lower starting hours in an audio call', 'Réagir avec professionnalisme quand un poste exige le samedi ou un temps partiel au téléphone'),
    ],
    13,
    [
      tip(
        b('5-Axis Career Grid: Hit 10 Strong B1 Questions Every Time', 'Grille Emploi en 5 axes : 10 questions B1 à coup sûr'),
        b(
          'Whenever you open a job, internship, or volunteer ad, ask 2 varied questions per pillar (= **10 complete B1 questions**): **1. Contract & Duration** (permanent vs fixed-term, start date, trial period), **2. Schedule & Remote** (weekly hours, Saturdays/evenings, hybrid days), **3. Pay & Perks** (salary/stipend, transit/meals, bonus/discount), **4. Team & Training** (onboarding, tools/skills required), **5. Recruitment** (how to apply, deadline, interview format).',
          'Devant toute offre d’emploi, stage ou bénévolat, couvrez 5 axes (2 questions chacun = **10 questions B1**) : **1. Contrat** (type, durée, début, essai), **2. Horaires et télétravail** (volume, week-ends, hybride), **3. Rémunération et avantages** (salaire, transport, titres-restaurant), **4. Équipe et formation** (accueil, compétences attendues), **5. Candidature** (envoi, date limite, entretien).',
        ),
      ),
      flash(
        b('Recruitment process, requirements & closing lines', 'Candidature, prérequis et formules de clôture'),
        [
          ['le processus de recrutement', b('the hiring / recruitment process', 'étapes depuis l’envoi du CV jusqu’à l’embauche')],
          ['une lettre de motivation', b('a cover letter', 'courrier expliquant pourquoi on postule au poste')],
          ['des références professionnelles', b('professional references', 'anciens employeurs ou professeurs pouvant vous recommander')],
          ['une exigence indispensable', b('an essential requirement', 'compétence sans laquelle on ne peut pas être retenu')],
          ['soumettre sa candidature', b('to submit one’s application', 'envoyer CV et lettre avant la date limite')],
          ['Je vous remercie de votre accueil.', b('Thank you for welcoming my call.', 'formule élégante de conclusion professionnelle')],
        ],
      ),
      doc(
        DOC_AD_LIBRAIRIE_LYON,
        b('Check this Lyon bookshop job ad. Which 3 missing questions belong to a complete B1 inquiry?', 'Observez cette offre en librairie à Lyon. Quelles 3 questions manquantes complètent une enquête B1 solide ?'),
        [
          b('Contract type & hourly wage, exact weekly/Saturday schedule, and how to submit the CV/cover letter', 'Type de contrat et rémunération, horaires hebdomadaires et samedis, et modalités de candidature'),
          b('Which sections of the bookshop are concerned and which Lyon district it is in', 'Quels rayons sont concernés et dans quel arrondissement se situe la librairie'),
          b('Whether the bookshop is independent with loyal neighborhood customers', 'Si la librairie est indépendante avec une clientèle fidèle du quartier'),
          b('Whether both part-time and full-time profiles might be considered', 'Si temps partiel et temps complet sont envisageables selon le profil'),
        ],
        {
          timer: 35,
          explain: b('Contemporary/youth books, Lyon 2e, independent vibe, and part/full-time option are written; contract, wage, Saturday hours, perks, and application steps are missing!', 'Rayons, Lyon 2e, ambiance et temps partiel ou complet sont déjà précisés ; contrat, salaire, samedis et candidature manquent.'),
        },
      ),
      dlg(
        b('Audio phone call: negotiating part-time shifts & recruitment steps in Lyon', 'Appel téléphonique : temps partiel et recrutement à Lyon'),
        b('Listen to Madame Bernard at the bookshop and respond with mature B1 composure even when hours differ from your ideal.', 'Écoutez Madame Bernard à la librairie et réagissez avec maturité B1 face aux contraintes d’horaire.'),
        [['Vous', 'm'], ['Madame Bernard', 'f']],
        [
          [0, 'Allô, bonjour Madame ! Je vous appelle au sujet du poste de conseiller en librairie à Lyon. Auriez-vous quelques minutes pour échanger sur l’organisation du poste ?', 'Hello Madam! I am calling about the bookseller advisor position in Lyon. Would you have a few minutes to discuss the role setup?'],
          [1, 'Bonjour Monsieur ! Oui, volontiers. Avez-vous déjà travaillé en librairie ou dans la vente spécialisée, ou cherchez-vous d’abord des précisions pratiques ?', 'Hello Sir! Yes, gladly. Have you already worked in a bookstore or specialized retail, or are you looking for practical details first?'],
          [0, { options: ['J’ai trois ans d’expérience en médiathèque, et je souhaiterais savoir quel type de contrat vous proposez ainsi que le volume horaire exact prévu dès le départ.', 'Oui, j’aime beaucoup lire ! Est-ce que vous vendez bien de la littérature contemporaine ?', 'Le poste est dans le deuxième arrondissement de Lyon ?'], explain: b('Briefly highlights relevant experience (« médiathèque ») and asks missing contract type + starting hours.', 'Met en valeur une expérience pertinente puis demande contrat et nombre d’heures précis.') }],
          [1, 'Nous démarrons avec un contrat temporaire de quatre mois à vingt-quatre heures par semaine, incluant obligatoirement le samedi, avec possibilité de passer à temps plein ensuite.', 'We start with a four-month fixed-term contract at twenty-four hours per week, necessarily including Saturdays, with a possibility of moving to full-time afterward.'],
          [0, { options: ['Je comprends tout à fait cette progression vers le temps plein, et travailler le samedi ne me pose aucun problème. Pourriez-vous me préciser la rémunération horaire et si une formation sur vos logiciels est assurée ?', 'Seulement vingt-quatre heures avec le samedi ? Non merci, je préfère un temps plein tout de suite !', 'Est-ce que le contrat dure bien quatre mois avec le samedi ?'], explain: b('Shows adaptability and enthusiasm, then smoothly checks hourly rate and software onboarding.', 'Montre souplesse et motivation puis vérifie salaire horaire et formation sur les outils.') }],
          [1, 'Nous proposons quatorze euros brut de l’heure, des titres-restaurant, une réduction sur les livres, et deux semaines d’accompagnement en binôme. Si cela vous intéresse, il suffit d’envoyer votre curriculum vitae avant vendredi soir.', 'We offer fourteen euros gross per hour, meal vouchers, a book discount, and two weeks of paired training. If this interests you, simply send your resume before Friday evening.'],
          [0, { options: ['Parfait, toutes ces conditions me conviennent pleinement ! Faut-il joindre une lettre de motivation et des références, et à quelle adresse dois-je transmettre mon dossier ?', 'Quatorze euros brut ! Très bien, je raccroche, salut !', 'Quelle réduction donnez-vous sur les livres de jeunesse ?'], explain: b('Reacts enthusiastically and checks final application details (cover letter, references, email address) before closing.', 'Confirme son intérêt et vérifie les pièces du dossier ainsi que l’adresse d’envoi.') }],
        ],
        true,
      ),
      hear(
        'Nous recevons les candidatures jusqu’au dix-huit octobre, puis nous organisons un premier entretien téléphonique suivi d’une mise en situation pratique en boutique la semaine suivante.',
        b('What are the two selection stages after submitting an application?', 'Quelles sont les deux étapes de sélection après l’envoi du dossier ?'),
        [
          b('First a phone interview, followed the next week by a practical in-store exercise', 'D’abord un entretien téléphonique, suivi la semaine d’après d’une mise en situation en boutique'),
          b('A written exam on October 18 followed immediately by a contract signing', 'Un examen écrit le dix-huit octobre suivi aussitôt de la signature'),
          b('Only an in-store test with no phone interview beforehand', 'Uniquement un essai en boutique sans aucun entretien préalable'),
          b('Two group interviews in November after the position starts', 'Deux entretiens collectifs en novembre après l’entrée en poste'),
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('Listen for « premier entretien téléphonique suivi d’une mise en situation pratique en boutique ».', 'Repérez les deux étapes : entretien téléphonique puis mise en situation pratique en boutique.'),
        },
      ),
      mc(
        P.best,
        [
          b('Comment se déroule le processus de recrutement une fois le dossier envoyé, et jusqu’à quelle date peut-on postuler ?', 'Comment se déroule le processus de recrutement une fois le dossier envoyé, et jusqu’à quelle date peut-on postuler ?'),
          b('Tu vas me rappeler quand après que j’envoie mon papier ?', 'Tu vas me rappeler quand après que j’envoie mon papier ?'),
          b('Est-ce qu’il y a un entretien difficile ou vous embauchez vite ?', 'Est-ce qu’il y a un entretien difficile ou vous embauchez vite ?'),
          b('Pourriez-vous me dire quand commence-t-il l’entretien d’embauche ?', 'Pourriez-vous me dire quand commence-t-il l’entretien d’embauche ?'),
        ],
        {
          fr: 'Quelle question B1 demande avec justesse les étapes d’entretien et la date limite de candidature ?',
          explain: b('Natural professional vocabulary (« processus de recrutement », « dossier », « postuler ») with flawless B1 grammar.', 'Vocabulaire professionnel précis et syntaxe B1 sans faute d’inversion après « si/quand ».'),
        },
      ),
      sort(
        b('Sort each career question into the 5-Axis Grid: Contract & Schedule, Pay & Training, or Application Steps.', 'Classez chaque question selon la grille B1 : Contrat et horaires, Salaire et formation, ou Candidature.'),
        [b('Contract & schedule', 'Contrat et horaires'), b('Pay, perks & training', 'Salaire, avantages et formation'), b('Application & timeline', 'Candidature et étapes')],
        [
          ['Le contrat temporaire peut-il évoluer vers un poste permanent ?', 0],
          ['Une formation interne accompagne-t-elle la prise de poste ?', 1],
          ['Faut-il joindre des lettres de recommandation à son dossier ?', 2],
          ['Les horaires incluent-ils des permanences le samedi ou en soirée ?', 0],
          ['Des titres-restaurant ou primes annuelles s’ajoutent-ils au brut ?', 1],
          ['Dans quel délai prévoyez-vous de recevoir les candidats en entretien ?', 2],
        ],
      ),
      gap(
        P.completeText,
        'Comment se ___ le processus de recrutement ? Et pour soumettre ma ___ , faut-il joindre une lettre de ___ ainsi que des références ?',
        [['déroule'], ['candidature'], ['motivation']],
        {
          choices: [
            ['déroule', 'déroulent', 'recrute'],
            ['candidature', 'formation', 'période'],
            ['motivation', 'rémunération', 'référence'],
          ],
          explain: b('Singular verb « se déroule » (le processus), « soumettre ma candidature », and « lettre de motivation ».', 'Accord singulier « se déroule », « soumettre ma candidature » et « lettre de motivation ».'),
        },
      ),
      ord(
        P.order,
        'Jusqu’à quelle date peut-on soumettre sa candidature pour ce poste ?',
        {
          tr: b('Until what date can one submit one’s application for this position?', 'Jusqu’à quelle date peut-on soumettre sa candidature pour ce poste ?'),
          extra: ['est-ce'],
          explain: b('Time limit stem « Jusqu’à quelle date » + impersonal inversion « peut-on » + « soumettre sa candidature pour ce poste ? ».', 'Formule très nette : Jusqu’à quelle date + peut-on + soumettre sa candidature…'),
        },
      ),
      say(
        'Comment se déroule le processus de recrutement, et faut-il joindre des références professionnelles en plus de la lettre de motivation ?',
        b('How does the recruitment process work, and should one attach professional references in addition to the cover letter?', 'Comment se déroule le processus de recrutement, et faut-il joindre des références professionnelles en plus de la lettre de motivation ?'),
        { tip: b('Articulate « processus de recrutement » cleanly and pause slightly before « et faut-il joindre ».', 'Détachez bien « processus de recrutement » avant d’enchaîner sur « et faut-il joindre ». ') },
      ),
      say(
        'Je vous remercie vivement pour votre accueil et ces précisions ! Je vous envoie mon dossier complet dès ce soir, excellente journée Madame !',
        b('Thank you very warmly for welcoming my call and for these details! I will send you my complete file tonight, have an excellent day Madam!', 'Je vous remercie vivement pour votre accueil et ces précisions ! Je vous envoie mon dossier complet dès ce soir, excellente journée Madame !'),
        { tip: b('Deliver the closing smoothly with poised energy so you end your job inquiry like a strong candidate.', 'Terminez avec énergie posée et courtoisie professionnelle.') },
      ),
    ],
    [
      b('Cover 5 career pillars x 2 questions (Contract, Schedule/Remote, Pay/Perks, Team/Training, Recruitment) to hit 10 questions.', 'Suivez la grille en 5 axes (Contrat, Horaires/Télétravail, Salaire/Avantages, Formation, Candidature) pour réussir 10 questions.'),
      b('Respond calmly when starting hours or Saturday shifts differ from ideal, showing adaptability while gathering full facts.', 'Montrez de l’adaptabilité face à un temps partiel évolutif ou au travail du samedi avant de valider l’ensemble.'),
      b('Always check application deadline, required documents (CV, cover letter, references), and interview stages before hanging up.', 'Vérifiez date limite, pièces exigées (CV, lettre, références) et étapes d’entretien avant de raccrocher.'),
    ],
    [
      ['le processus de recrutement', b('the hiring process', 'ensemble des étapes pour sélectionner un candidat')],
      ['une mise en situation', b('a practical job simulation/test', 'exercice concret reproduisant une tâche réelle du métier')],
      ['en binôme', b('paired with a colleague/mentor', 'à deux, accompagné d’un collègue expérimenté')],
      ['brut / net', b('gross / net pay', 'salaire avant ou après déduction des cotisations')],
      ['la lettre de motivation', b('cover letter', 'texte présentant son parcours et son intérêt pour le poste')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eoa-05-l5-graded-tef-assignment', 'tef26-eoa-05-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Job Inquiry Call (B1)', 'Devoir noté type TEF : appel offre d’emploi (B1)'),
    b('Complete your graded B1 TEF Section A assignment on a Québec City community project coordinator job with timed checks and a full audio phone call.', 'Réussir le devoir noté type TEF Section A (B1) sur une offre de chargé(e) de projets à Québec avec exercices chronométrés et appel audio complet.'),
    [
      b('Filter stated job duties from 10 genuine missing workplace questions under TEF Section A timing', 'Écarter les tâches déjà décrites et cibler 10 vraies questions emploi manquantes sous chrono'),
      b('Extract salary, hybrid remote days, training, and application steps on single-play audio', 'Saisir salaire, jours de télétravail, formation et candidature dès la première écoute'),
      b('Complete the capstone audio-only HR phone inquiry for Maison des citoyens in Québec City', 'Réussir l’appel téléphonique audio complet auprès de la Maison des citoyens à Québec'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section A Job Offer Call (B1)', 'Devoir noté type TEF : EO Section A Offre d’emploi (B1)'),
        b(
          '**Exam Protocol**: Read the Québec City job posting carefully, clear all timed comprehension, register, and dictation tasks (zero penalty on MCQs), then lead the **capstone audio-only phone call** covering ~10 varied professional questions: **contract type & length**, **weekly schedule & remote work**, **onboarding training**, **salary & perks**, **required skills**, and **recruitment timeline**.',
          '**Protocole d’examen** : lisez l’offre d’emploi à Québec, réussissez les questions chronométrées (zéro pénalité), puis menez l’**appel téléphonique audio complet** en posant environ **10 questions variées au vouvoiement professionnel** : **type et durée de contrat**, **horaires et télétravail**, **formation d’accueil**, **rémunération et avantages**, **compétences attendues** et **recrutement**.',
        ),
      ),
      doc(
        DOC_EXAM_COORD_QUEBEC,
        b('Which option contains ONLY information ALREADY printed in this Québec City job posting?', 'Quelle option liste UNIQUEMENT des informations DÉJÀ écrites dans cette offre d’emploi à Québec ?'),
        [
          b('City (Québec), duties (citizen workshops, local partnerships, newsletter), desired start next month', 'Ville de Québec, missions (ateliers citoyens, partenariats, infolettre), entrée dès le mois prochain'),
          b('Contract type, annual or hourly salary, hybrid remote-work days, and probation period', 'Type de contrat, salaire horaire ou annuel, jours de télétravail et période d’essai'),
          b('Weekly schedule, evening meeting frequency, onboarding training, and health insurance perks', 'Volume horaire, réunions en soirée, formation d’accueil et avantages sociaux'),
          b('Application deadline, required references, and interview stages', 'Date limite de candidature, références exigées et étapes d’entretien'),
        ],
        {
          timer: 40,
          explain: b('City, three core duties, and next-month target start are stated; contract, salary, remote work, training, perks, and recruitment steps are all missing!', 'Ville, missions et entrée souhaitée le mois prochain sont déjà précisés ; contrat, salaire, télétravail, formation, avantages et recrutement manquent.'),
        },
      ),
      hear(
        'Allô, bonjour ! Oui, je dirige les ressources humaines à la Maison des citoyens et je peux vous accorder cinq minutes. Appelez-vous pour le poste de chargé de projets ?',
        b('Choose your strongest B1 formal opening confirming the role and starting with a varied organization question.', 'Choisissez la meilleure ouverture B1 confirmant le poste puis posant une première question d’organisation variée.'),
        [
          b('Oui, bonjour Madame ! Je vous appelle bien pour ce poste. Pourriez-vous d’abord me préciser de quel type de contrat il s’agit et quel est le volume horaire hebdomadaire ?', 'Oui, bonjour Madame ! Je vous appelle bien pour ce poste. Pourriez-vous d’abord me préciser de quel type de contrat il s’agit et quel est le volume horaire hebdomadaire ?'),
          b('Salut ! Est-ce que le poste commence bien dès le mois prochain avec des partenariats locaux ?', 'Salut ! Est-ce que le poste commence bien dès le mois prochain avec des partenariats locaux ?'),
          b('Oui ! Combien donnez-vous de salaire par mois tout de suite ?', 'Oui ! Combien donnez-vous de salaire par mois tout de suite ?'),
          b('Merci beaucoup pour votre aide et très bonne fin de journée !', 'Merci beaucoup pour votre aide et très bonne fin de journée !'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Polite vous confirmation + starts cleanly with contract type and weekly schedule via « Pourriez-vous d’abord me préciser… ».', 'Confirmation polie au vouvoiement suivie d’une question structurée sur contrat et volume horaire.'),
        },
      ),
      hear(
        'Il s’agit d’un poste permanent à trente-cinq heures par semaine, incluant occasionnellement une soirée par mois pour animer un atelier citoyen, avec deux jours de télétravail possibles.',
        b('What exact working conditions did the HR director just outline?', 'Quelles conditions exactes la directrice RH vient-elle de décrire ?'),
        [
          b('Permanent 35-hour/week position, occasional monthly evening workshop, and up to two remote days/week', 'Poste permanent à trente-cinq heures par semaine, une soirée par mois occasionnelle et deux jours de télétravail possibles'),
          b('Fixed 6-month contract working every evening with no remote work', 'Contrat de six mois avec travail chaque soir sans aucun télétravail'),
          b('Permanent 45-hour/week role requiring full on-site attendance five days a week', 'Poste permanent de quarante-cinq heures entièrement en présentiel cinq jours sur cinq'),
          b('Part-time 15-hour contract solely from home with no citizen workshops', 'Temps partiel de quinze heures uniquement à domicile sans ateliers'),
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('Listen for « poste permanent à trente-cinq heures », « occasionnellement une soirée par mois », and « deux jours de télétravail possibles ».', 'Repérez « poste permanent », « trente-cinq heures », « une soirée par mois » et « deux jours de télétravail ».'),
        },
      ),
      mc(
        P.form,
        [
          b('Une formation d’intégration est-elle assurée sur vos outils numériques, et quelle est la fourchette salariale prévue ?', 'Une formation d’intégration est-elle assurée sur vos outils numériques, et quelle est la fourchette salariale prévue ?'),
          b('Une formation d’intégration est-il assuré et quel est la fourchette salariale ?', 'Une formation d’intégration est-il assuré et quel est la fourchette salariale ?'),
          b('Est-ce que tu formes les nouveaux sur tes ordinateurs et tu paies combien ?', 'Est-ce que tu formes les nouveaux sur tes ordinateurs et tu paies combien ?'),
          b('Pourriez-vous me dire si bénéficient les employés d’une formation interne ?', 'Pourriez-vous me dire si bénéficient les employés d’une formation interne ?'),
        ],
        {
          timer: 30,
          explain: b('Correct feminine agreements (« formation… assurée », « quelle est la fourchette ») and smooth formal inversion.', 'Accords féminins exacts (« formation assurée », « quelle est la fourchette ») et registre soigné.'),
        },
      ),
      gap(
        P.completeText,
        'Les employés ___ -ils d’une assurance collective ? Et comment ___ le processus de ___ une fois le dossier envoyé ?',
        [['bénéficient'], ['se déroule'], ['recrutement']],
        {
          choices: [
            ['bénéficient', 'bénéficie', 'proposent'],
            ['se déroule', 'se déroulent', 'prévoit'],
            ['recrutement', 'télétravail', 'salaire'],
          ],
          explain: b('Plural inversion « Les employés bénéficient-ils », singular « comment se déroule le processus », and « de recrutement ».', 'Inversion plurielle « bénéficient-ils », singulier « se déroule le processus » et « recrutement ».'),
        },
      ),
      ord(
        P.order,
        'Quelle est la durée de la période d’essai pour ce poste ?',
        {
          tr: b('What is the length of the probationary period for this position?', 'Quelle est la durée de la période d’essai pour ce poste ?'),
          extra: ['combien'],
          explain: b('Feminine « Quelle est la durée » + « de la période d’essai » + « pour ce poste ? ».', 'Question nette au féminin : Quelle est la durée + de la période d’essai + pour ce poste ?'),
        },
      ),
      conj(
        'rejoindre',
        b('Present tense (joining a team / organization: Je serais ravi de rejoindre votre équipe)', 'Présent (intégrer une équipe : quand pourrais-je rejoindre l’équipe ?)'),
        [
          ['je', 'rejoins'],
          ['tu', 'rejoins'],
          ['il / elle', 'rejoint'],
          ['nous', 'rejoignons'],
          ['vous', 'rejoignez'],
          ['ils / elles', 'rejoignent'],
        ],
        {
          given: [0, 3],
          explain: b('Like joindre: -d- disappears in present singular (rejoins, rejoint) and -gn- appears in all plural forms (rejoignons, rejoignez, rejoignent).', 'Modèle de joindre : le d disparaît au singulier (rejoins, rejoint) et -gn- apparaît au pluriel (rejoignons, rejoignent).'),
        },
      ),
      dict(
        'J’aimerais savoir quelles compétences numériques sont indispensables dès la prise de poste.',
        {
          voice: 'm',
          hint: b('Feminine plural « quelles compétences numériques sont indispensables » and « prise de poste ».', 'Accord féminin pluriel sur « quelles compétences numériques sont indispensables ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-A Audio Phone Call: Maison des citoyens (Québec)', 'Appel noté TEF EO-A : Maison des citoyens à Québec'),
        b('Lead the full audio-only simulated B1 recruiter call with HR Director Élodie covering contract, remote days, training, pay, perks, and recruitment.', 'Menez l’appel téléphonique audio B1 complet avec Élodie (RH) : contrat, télétravail, formation, salaire, avantages et recrutement.'),
        [['Vous', 'm'], ['Élodie (Direction RH)', 'f']],
        [
          [0, { options: ['Allô, bonjour Madame ! Je vous appelle au sujet du poste de chargé de projets communautaires. Auriez-vous cinq minutes pour échanger sur ce recrutement ?', 'Bonjour ! Est-ce que le poste consiste à gérer des ateliers citoyens dès le mois prochain ?', 'Salut Élodie, c’est combien le salaire de ce poste à Québec ?'], explain: b('Professional greeting, names the exact role, and checks availability without repeating ad text or jumping immediately to money.', 'Accueil professionnel au vouvoiement sans redemander les missions ni demander d’emblée le salaire.') }],
          [1, 'Bonjour Monsieur ! Oui, avec grand plaisir, je suis disponible. Avez-vous déjà coordonné des projets associatifs ou municipaux ?', 'Hello Sir! Yes, gladly, I am available. Have you already coordinated community or municipal projects?'],
          [0, { options: ['Oui, j’ai géré des événements de quartier pendant deux ans. Pourriez-vous m’indiquer de quel type de contrat il s’agit et comment s’organise la répartition entre présentiel et télétravail ?', 'Oui, beaucoup ! Est-ce que le bureau est bien situé dans Québec ?', 'Votre infolettre municipale paraît tous les combien ?'], explain: b('Answers concisely with relevant experience, then probes missing contract type and hybrid remote-work schedule.', 'Répond brièvement par son expérience puis demande type de contrat et répartition présentiel/télétravail.') }],
          [1, 'C’est un poste permanent à trente-cinq heures par semaine, avec une période d’essai de trois mois. Après un mois d’intégration sur place, vous pouvez travailler jusqu’à deux jours par semaine à distance.', 'It is a permanent thirty-five-hour-per-week role with a three-month probation period. After one month of on-site onboarding, you may work up to two days per week remotely.'],
          [0, { options: ['Parfait, cet équilibre hybride est très appréciable ! Une formation est-elle assurée sur vos outils d’infolettre, et quelle est la fourchette salariale ainsi que les avantages prévus ?', 'Deux jours à distance seulement après un mois ? C’est dommage !', 'Est-ce que la période d’essai dure bien trois mois déjà ?'], explain: b('Reacts warmly to the hybrid setup, then asks missing training, salary bracket, and employee perks smoothly.', 'Valorise l’équilibre hybride puis enchaîne sur formation, fourchette salariale et avantages.') }],
          [1, 'Oui, notre chargée de communication vous formera dès la première semaine. Le salaire démarre à cinquante-deux mille dollars par an, avec quatre semaines de vacances et une assurance collective complète.', 'Yes, our communications lead will train you from week one. Salary starts at fifty-two thousand dollars per year, with four weeks’ vacation and full group insurance.'],
          [0, { options: ['C’est très attractif et rassurant ! Si je comprends bien, les candidatures sont encore ouvertes : comment se déroule le recrutement et quels documents faut-il transmettre ?', 'Cinquante-deux mille dollars ! Envoyez-moi le contrat tout de suite !', 'Combien de semaines de vacances offrez-vous déjà ?'], explain: b('Reacts positively, uses B1 confirmation phrasing, and closes the inquiry by checking recruitment process and required documents.', 'Réagit avec tact puis termine l’enquête sur le processus de recrutement et les documents à envoyer.') }],
          [1, 'Il suffit d’envoyer votre curriculum vitae accompagné d’une courte lettre de motivation avant mardi prochain. Nous recevrons ensuite les candidats retenus en entretien individuel.', 'Simply send your resume along with a short cover letter before next Tuesday. We will then invite shortlisted candidates for an individual interview.'],
          [0, { options: ['Parfait, tout est extrêmement clair ! Je prépare mon dossier dès ce soir et je vous le fais parvenir avant mardi. Merci vivement pour votre accueil, bonne journée Madame !', 'Okay, c’est bon, au revoir !', 'Est-ce qu’il faut des références écrites pour mardi ?'], explain: b('Confirms your exact next action (« avant mardi ») and delivers a warm, polished professional sign-off.', 'Confirme votre envoi avant mardi et conclut avec élégance professionnelle.') }],
        ],
        true,
      ),
      say(
        'Parfait, tout est extrêmement clair ! Je vous fais parvenir mon dossier complet dès demain matin. Merci vivement pour votre accueil et excellente journée, Madame !',
        b('Perfect, everything is extremely clear! I will send you my complete application tomorrow morning. Thank you warmly for welcoming my call and have a great day, Madam!', 'Parfait, tout est extrêmement clair ! Je vous fais parvenir mon dossier complet dès demain matin. Merci vivement pour votre accueil et excellente journée, Madame !'),
        { tip: b('Pronounce « je vous fais parvenir » smoothly and end with calm professional confidence.', 'Enchaînez « je vous fais parvenir » avec naturel et concluez d’une voix posée.') },
      ),
    ],
    [
      b('Follow the 5-axis job-call structure: Contract/Hours -> Remote Work -> Onboarding -> Pay/Perks -> Recruitment.', 'Suivez les 5 axes emploi : Contrat/Horaires -> Télétravail -> Formation -> Salaire/Avantages -> Recrutement.'),
      b('Always tie your questions briefly to relevant background so you sound like a serious candidate.', 'Appuyez brièvement vos questions sur votre expérience pour renforcer votre crédibilité.'),
      b('Confirm deadlines, document formats, and interview stages clearly before thanking the coordinator.', 'Validez date limite, pièces exigées et étapes d’entretien avant de prendre congé poliment.'),
    ],
    [
      ['une fourchette salariale', b('a salary range / bracket', 'montant minimum et maximum prévu pour le salaire')],
      ['une assurance collective', b('group health/benefits insurance', 'couverture santé et prévoyance offerte par l’employeur')],
      ['faire parvenir', b('to send / forward (formal)', 'envoyer ou transmettre un document officiellement')],
      ['à distance', b('remotely (from home)', 'en télétravail hors des bureaux')],
      ['retenu(e) en entretien', b('shortlisted for an interview', 'sélectionné(e) parmi les candidats pour passer un entretien')],
    ],
  ),
];

export default lessons;
