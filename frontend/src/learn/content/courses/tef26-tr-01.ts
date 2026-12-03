import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Prepare for France’s 2026 TEF IRN (Intégration, Résidence et Nationalité) A2 threshold required since January 1, 2026 for the multi-year residence permit (carte de séjour pluriannuelle). Across the 1h30 four-skill session (CE 20Q/30m, CO 20Q/20m, EE 2 tasks ~30m, EO 2 sections ~10m), train every skill evenly so no single weak paper caps your overall certification.',
    'Préparez le seuil obligatoire A2 du TEF IRN 2026 (Intégration, Résidence et Nationalité), exigé en France depuis le 1er janvier 2026 pour la carte de séjour pluriannuelle. Sur le format complet d’1 h 30 (CE 20 Q / 30 min, CO 20 Q / 20 min, EE 2 tâches ~30 min, EO 2 sections ~10 min), équilibrez les quatre compétences pour éviter toute note bloquante.',
  ),
  outcomes: [
    b('Navigate the 1h30 four-skill TEF IRN format without leaving blanks or missing the weakest-skill rule', 'Maîtriser le format TEF IRN d’1 h 30 en quatre compétences sans case vide ni faiblesse bloquante'),
    b('Decode French prefecture, mairie, CPAM, CAF, and transit notices quickly in Reading (CE) and Listening (CO)', 'Comprendre vite les avis de préfecture, mairie, CPAM, CAF et transports en CE et CO'),
    b('Handle both TEF IRN Oral sections: polite vous inquiry (Sec A) and friendly tu invitation (Sec B)', 'Réussir les deux sections d’oral : demande polie au vouvoiement (Sec A) et échange amical au tutoiement (Sec B)'),
    b('Write clean A2 continuations and short messages in past and present tenses within the ~30-minute EE window', 'Rédiger des suites et messages A2 clairs au passé et au présent dans le temps imparti en EE'),
  ],
};

const DOC_PREFECTURE_NOTICE: Doc = {
  look: 'notice',
  title: b('Préfecture du Rhône - Accueil Titres de séjour', 'Préfecture du Rhône - Accueil Titres de séjour'),
  text: 'RENOUVELLEMENT CARTE DE SÉJOUR PLURIANNUELLE\nAccueil uniquement sur rendez-vous du lundi au vendredi de 8 h 30 à 15 h 30.\nPièces obligatoires : passeport en cours de validité, justificatif de domicile de moins de trois mois, attestation de réussite TEF IRN niveau A2 dans les quatre compétences.\nAucun dossier incomplet ne sera accepté au guichet.',
};

const DOC_CPAM_EMAIL: Doc = {
  look: 'email',
  title: b('Courriel - Assurance Maladie (CPAM)', 'Courriel - Assurance Maladie (CPAM)'),
  text: 'Objet : Mise à jour de votre dossier carte Vitale\n\nBonjour,\nPour finaliser le remboursement de vos derniers frais médicaux, merci de déposer sur votre compte Ameli avant vendredi : un relevé d’identité bancaire (RIB) à votre nom et votre dernière attestation de travail.\nPassé ce délai, le traitement de votre demande sera suspendu jusqu’à réception des pièces.\nCordialement,\nVotre caisse d’Assurance Maladie',
};

const DOC_MAIRIE_FRENCH_CLASS: Doc = {
  look: 'ad',
  title: b('Affiche - Mairie de quartier de Lille', 'Affiche - Mairie de quartier de Lille'),
  text: 'ATELIERS NUMÉRIQUES ET FRANÇAIS PRATIQUE\nApprenez à utiliser les services en ligne (CAF, impôts, Ameli) avec un animateur bienveillant.\nTous les samedis matin - Centre social Vauban, Lille\nPetits groupes de 10 personnes. Renseignements par téléphone auprès de l’accueil.',
};

const DOC_POST_LEAD: Doc = {
  look: 'article',
  title: b('Brève locale - Bureau de poste de Bordeaux', 'Brève locale - Bureau de poste de Bordeaux'),
  text: 'Hier après-midi, vers 15 h 30, au bureau de poste de Bordeaux, un jeune père de famille a posé son dossier sur le comptoir avant de répondre à un appel urgent…',
};

const DOC_CAF_NOTICE: Doc = {
  look: 'notice',
  title: b('Avis officiel - Caisse d’Allocations Familiales (CAF)', 'Avis officiel - Caisse d’Allocations Familiales (CAF)'),
  text: 'AIDE AU LOGEMENT - DÉCLARATION TRIMESTRIELLE\nAttention : vous devez déclarer vos revenus des trois derniers mois sur caf.fr au plus tard le 25 mars.\nEn cas de changement d’adresse ou de situation familiale, signalez-le dans les quinze jours.\nPermanence d’aide sans rendez-vous : mardi et jeudi de 9 h 00 à 12 h 00 au guichet B.',
};

const C = 'tef26-tr-01';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-tr-01-l1-irn-2026-a2-blueprint', 'tef26-tr-01-l1-reforme-2026-et-format-tef-irn'],
    b('2026 France Reform & TEF IRN A2 Format', 'Réforme 2026 et format TEF IRN A2'),
    b('Master the January 2026 French residence-permit rule, the 1h30 four-skill TEF IRN layout, and essential administrative vocabulary.', 'Comprendre la réforme de janvier 2026 en France, le format d’1 h 30 du TEF IRN et le lexique administratif de base.'),
    [
      b('Understand why France requires A2 in all 4 skills (CE, CO, EE, EO) since January 1, 2026', 'Comprendre l’exigence du niveau A2 dans les 4 compétences depuis le 1er janvier 2026'),
      b('Memorize the exact timings of the 1h30 TEF IRN session and the zero-penalty rule', 'Retenir la durée exacte de chaque épreuve sur 1 h 30 et l’absence de point négatif'),
      b('Read and hear core French prefecture and mairie instructions accurately', 'Repérer les informations clés dans un avis de préfecture ou un message de mairie'),
    ],
    12,
    [
      exam(
        b('France 2026 Reform: TEF IRN 1h30 Format for Carte de Séjour Pluriannuelle', 'Réforme France 2026 : le TEF IRN d’1 h 30 pour la carte de séjour pluriannuelle'),
        b(
          'Effective **January 1, 2026**, applicants for a **carte de séjour pluriannuelle** in France must validate **level A2 across all four skills** of the **TEF IRN** (approx. **1h30** total): **CE** (20 questions / 30 min), **CO** (20 questions / 20 min, single play), **EE** (2 short tasks / ~30 min), and **EO** (2 oral sections / ~10 min). Crucial rule: **the weakest skill caps your overall level**, and there is **zero guessing penalty** on CE and CO!',
          'Depuis le **1er janvier 2026**, obtenir une **carte de séjour pluriannuelle** en France exige le **niveau A2 validé dans les quatre compétences** du **TEF IRN** (environ **1 h 30** au total) : **CE** (20 Q / 30 min), **CO** (20 Q / 20 min, écoute unique), **EE** (2 tâches / ~30 min) et **EO** (2 sections / ~10 min). Règle capitale : **votre compétence la plus faible fixe le résultat final**, et il n’y a **aucun point négatif** en CE ni en CO !',
        ),
      ),
      card(
        b('Your 1h30 TEF IRN four-paper roadmap', 'Votre feuille de route en 1 h 30'),
        b(
          'Every paper tests practical everyday French in France (appointments, housing, health, work, neighborhood services). Keep your timing balanced across all four sections:',
          'Chaque épreuve porte sur le français concret du quotidien en France (rendez-vous, logement, santé, travail, services de quartier). Gardez un niveau régulier partout :',
        ),
        {
          table: {
            head: [b('Paper', 'Épreuve'), b('Format & Timing', 'Format et durée'), b('A2 Target', 'Objectif A2')],
            rows: [
              [b('Reading (CE)', 'Compréhension écrite'), '20 Q / 30 min', b('Signs, notices, short emails', 'Panneaux, avis, courriels courts')],
              [b('Listening (CO)', 'Compréhension orale'), '20 Q / 20 min (1 play)', b('Counter talks, voicemails, transit', 'Guichet, répondeurs, annonces')],
              [b('Writing (EE)', 'Expression écrite'), '2 tasks / ~30 min', b('Simple past narrative + message', 'Récit simple au passé + message')],
              [b('Speaking (EO)', 'Expression orale'), '2 sections / ~10 min', b('Polite inquiry + friendly plan', 'Demande polie + invitation amicale')],
            ],
          },
        },
      ),
      flash(
        b('Core administrative words in France', 'Lexique administratif essentiel en France'),
        [
          ['un titre de séjour', b('a residence permit', 'document officiel autorisant à résider en France')],
          ['un justificatif de domicile', b('proof of address', 'facture ou attestation prouvant votre adresse')],
          ['la préfecture', b('prefecture (state admin office)', 'service public gérant les titres de séjour')],
          ['un rendez-vous', b('an appointment', 'heure et jour fixés pour être reçu')],
          ['le guichet', b('service counter / desk', 'comptoir où un agent accueille le public')],
          ['en cours de validité', b('currently valid / not expired', 'document qui n’est pas expiré')],
        ],
      ),
      doc(
        DOC_PREFECTURE_NOTICE,
        b('According to this prefecture notice, what must every applicant show at the counter?', 'D’après cet avis de préfecture, que doit obligatoirement présenter chaque demandeur au guichet ?'),
        [
          b('A valid passport, proof of address under 3 months old, and A2 TEF IRN in all 4 skills', 'Un passeport valide, un justificatif de domicile de moins de 3 mois et le TEF IRN A2 dans les 4 compétences'),
          b('Only an old residence card and an A1 listening certificate', 'Seulement une ancienne carte de séjour et une attestation A1 à l’oral'),
          b('A paper file dropped off without an appointment on Saturday mornings', 'Un dossier papier déposé sans rendez-vous le samedi matin'),
          b('A letter from a friend replacing the proof of address', 'Une lettre d’un ami remplaçant le justificatif de domicile'),
        ],
        {
          timer: 35,
          explain: b('Notice the four key rules: appointment only, Monday-Friday 8:30-15:30, recent proof of address (<3 months), and A2 in all 4 skills.', 'L’affiche précise : rendez-vous obligatoire, lundi-vendredi, justificatif de moins de 3 mois et TEF IRN A2 dans les 4 compétences.'),
        },
      ),
      hear(
        'Bonjour madame, pour votre titre de séjour, prenez un ticket à la borne bleue et attendez devant le guichet numéro trois. L’agent vous appellera dans dix minutes.',
        b('What should the visitor do first according to this welcome message?', 'Que doit faire la personne en premier d’après ce message d’accueil ?'),
        [
          b('Take a ticket at the blue kiosk and wait in front of counter 3', 'Prendre un ticket à la borne bleue et attendre devant le guichet numéro 3'),
          b('Go directly inside office number 10 without waiting', 'Entrer directement dans le bureau numéro 10 sans attendre'),
          b('Come back tomorrow afternoon with two photos', 'Revenir demain après-midi avec deux photos'),
          b('Pay a fee at the post office across the street', 'Payer une taxe au bureau de poste en face'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Listen for « prenez un ticket à la borne bleue » and « guichet numéro trois ».', 'Repérez les deux actions immédiates : prendre un ticket à la borne bleue puis attendre au guichet 3.'),
        },
      ),
      mc(
        P.best,
        [
          b('She does NOT qualify yet because the weakest skill (A1 in Writing) caps her overall result.', 'Elle ne valide pas encore le seuil A2 car la compétence la plus faible (A1 en EE) bloque le niveau global.'),
          b('She passes easily because the average of B1 + A2 + A2 + A1 is still A2.', 'Elle réussit automatiquement grâce à la moyenne de ses quatre notes.'),
          b('Only Speaking and Listening count for the 2026 residence permit in France.', 'Seules l’oral et l’écoute comptent pour la carte de séjour en 2026.'),
          b('She loses one extra point for each incorrect guess on the Reading test.', 'Elle perd un point supplémentaire pour chaque mauvaise réponse en CE.'),
        ],
        {
          fr: 'Nadia obtient B1 en CO, A2 en CE, A2 en EO mais A1 en Expression Écrite au TEF IRN 2026. Quel est son résultat ?',
          explain: b('Since Jan 2026, every single skill (CE, CO, EE, EO) must reach A2; one A1 paper prevents validation.', 'Depuis janvier 2026, chaque épreuve doit atteindre A2 : un A1 en EE empêche la validation globale.'),
        },
      ),
      pairs(
        P.match,
        [
          ['prendre rendez-vous', b('to book an appointment', 'réserver un créneau à l’avance')],
          ['remplir un formulaire', b('to fill out a form', 'compléter un document administratif')],
          ['une pièce d’identité', b('an ID document', 'passeport ou carte nationale')],
          ['les horaires d’ouverture', b('opening hours', 'heures où le service accueille le public')],
          ['un dossier complet', b('a complete application file', 'ensemble des papiers demandés sans manque')],
        ],
      ),
      gap(
        P.completeText,
        'Bonjour, je viens pour mon ___ de 10 heures. Voici mon passeport et mon ___ de domicile de ce mois. À quel ___ dois-je attendre ?',
        [['rendez-vous'], ['justificatif'], ['guichet']],
        {
          choices: [
            ['rendez-vous', 'formulaire', 'numéro'],
            ['justificatif', 'horaire', 'ticket'],
            ['guichet', 'dossier', 'temps'],
          ],
          explain: b('Standard A2 counter script: « rendez-vous » (appointment), « justificatif de domicile » (proof of address), « guichet » (counter).', 'Enchaînement exact au guichet : rendez-vous, justificatif de domicile et guichet.'),
        },
      ),
      ord(
        P.order,
        'Vous devez apporter un justificatif de domicile récent.',
        {
          tr: b('You must bring a recent proof of address.', 'Vous devez apporter un justificatif de domicile récent.'),
          extra: ['demain'],
          explain: b('Subject (Vous) + modal (devez) + infinitive (apporter) + noun phrase (un justificatif de domicile récent).', 'Structure simple : sujet + verbe devoir + infinitif + complément.'),
        },
      ),
      sort(
        b('Sort each TEF IRN rule into Reading & Writing (CE/EE) or Listening & Speaking (CO/EO).', 'Classez chaque caractéristique du TEF IRN : Écrit (CE/EE) ou Oral (CO/EO).'),
        [b('Reading & Writing (CE / EE)', 'Écrit (CE / EE)'), b('Listening & Speaking (CO / EO)', 'Oral (CO / EO)')],
        [
          ['CE : 20 questions en 30 minutes', 0],
          ['CO : 20 questions en 20 minutes à écoute unique', 1],
          ['EE : deux tâches écrites en 30 minutes environ', 0],
          ['EO : deux sections face à l’examinateur (~10 min)', 1],
          ['Lire un avis officiel ou un courriel de la CAF', 0],
          ['Poser des questions au téléphone et convaincre un ami', 1],
        ],
      ),
      say(
        'Bonjour monsieur, j’ai rendez-vous à dix heures pour renouveler mon titre de séjour.',
        b('Hello sir, I have an appointment at ten o’clock to renew my residence permit.', 'Bonjour monsieur, j’ai rendez-vous à dix heures pour renouveler mon titre de séjour.'),
        { tip: b('Pronounce « renouveler » smoothly and keep a polite, steady tone.', 'Articulez nettement « rendez-vous » et « renouveler » d’une voix posée.') },
      ),
    ],
    [
      b('Since January 1, 2026, France requires validated A2 across all 4 TEF IRN skills (CE, CO, EE, EO) for the multi-year permit.', 'Depuis le 1er janvier 2026, la carte de séjour pluriannuelle exige le niveau A2 dans les 4 épreuves du TEF IRN.'),
      b('The full TEF IRN lasts ~1h30: CE (20Q/30m), CO (20Q/20m), EE (2 tasks/~30m), EO (2 sections/~10m).', 'Le TEF IRN dure environ 1 h 30 : CE (20 Q / 30 min), CO (20 Q / 20 min), EE (2 tâches / ~30 min), EO (2 sections / ~10 min).'),
      b('Never leave a blank answer on CE or CO: wrong answers carry zero penalty.', 'Ne laissez aucune question vide en CE ou CO : il n’y a aucun point négatif.'),
    ],
    [
      ['la carte de séjour pluriannuelle', b('multi-year residence permit in France', 'titre de séjour valable plusieurs années')],
      ['la borne', b('self-service kiosk / ticket machine', 'machine où l’on prend un ticket d’attente')],
      ['renouveler', b('to renew (a permit or card)', 'demander une prolongation officielle')],
      ['au guichet', b('at the service counter', 'devant le comptoir de l’agent')],
      ['incomplet / incomplète', b('incomplete (missing a paper)', 'où il manque une pièce obligatoire')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-tr-01-l2-ce-co-daily-admin-traps', 'tef26-tr-01-l2-pieges-ce-co-vie-quotidienne'],
    b('CE & CO Clinic: Appointments, Health & Numbers', 'Clinique CE et CO : rendez-vous, santé et horaires'),
    b('Beat A2 traps in Reading and Listening: spot negation, changed schedules, CPAM email deadlines, and obligation verbs.', 'Déjouer les pièges A2 en CE et CO : négation, changements d’horaire, délais administratifs et verbes d’obligation.'),
    [
      b('Avoid single-play Listening freeze and zero-penalty blank questions', 'Éviter le blocage à l’écoute unique et ne laisser aucune case vide'),
      b('Catch schedule changes, prices, and negation (ne… plus / ne… pas encore) accurately', 'Repérer exactement les changements d’heure, prix et négations (ne… plus / ne… pas encore)'),
      b('Conjugate devoir cleanly in the present tense for administrative rules', 'Conjuguer devoir au présent pour exprimer les obligations administratives'),
    ],
    12,
    [
      trap(
        b('A2 Trap Clinic: Single-Play CO & Weakest-Skill Blindness', 'Pièges A2 : panique en CO unique et négligence d’une épreuve'),
        b(
          'Two traps sink A2 candidates every week:\n1. **Freezing after a missed word in CO**: Recordings play **once only** in a 20-minute tunnel. If you miss one number, keep listening for the **confirmation** at the end, pick the best match immediately, and move on!\n2. **Ignoring EE or EO while practicing only MCQs**: Scoring B1 in CE/CO still fails the 2026 permit if EE drops to A1.',
          'Deux pièges font chuter les candidats A2 :\n1. **Rester bloqué après un mot raté en CO** : l’audio ne passe **qu’une fois**. Si un chiffre vous échappe, écoutez la **confirmation finale**, cochez la meilleure option sans hésiter et avancez !\n2. **Négliger l’écrit ou l’oral** : obtenir B1 en CE/CO ne suffit pas si l’EE tombe en A1.',
        ),
      ),
      tip(
        b('Catch the three A2 anchors on every notice or audio clip', 'Repérer les trois ancres A2 dans tout avis ou audio'),
        b(
          'Train your eyes and ears to grab three items right away:\n• **Deadline / Changed time**: *avant vendredi*, *déplacé à jeudi matin*.\n• **Condition or negative word**: *uniquement*, *ne… plus*, *sans rendez-vous*.\n• **Action required**: *déposer un document*, *prendre la navette*, *rappeler*.',
          'Habituez vos yeux et vos oreilles à saisir trois indices :\n• **Délai ou nouvel horaire** : *avant vendredi*, *déplacé à jeudi matin*.\n• **Restriction ou négation** : *uniquement*, *ne… plus*, *sans rendez-vous*.\n• **Action demandée** : *déposer une pièce*, *prendre la navette*, *rappeler*.',
        ),
        {
          ex: [
            ['Le guichet ne délivre plus de formulaires papier.', b('The counter no longer hands out paper forms.', '« ne… plus » indique une suppression définitive.')],
            ['Votre carte n’est pas encore prête.', b('Your card is not ready yet.', '« ne… pas encore » veut dire qu’il faut patienter.')],
          ],
        },
      ),
      flash(
        b('Health, banking & schedule terms in France', 'Mots clés santé, banque et rendez-vous'),
        [
          ['la carte Vitale', b('French health insurance card', 'carte personnelle pour les soins médicaux en France')],
          ['un créneau horaire', b('a time slot', 'tranche horaire disponible pour un rendez-vous')],
          ['un RIB', b('bank account details slip', 'document donnant votre IBAN pour un virement')],
          ['reporté / déplacé', b('postponed / moved to a new time', 'changé pour une autre date ou heure')],
          ['une navette', b('shuttle bus (replacement transit)', 'bus provisoire remplaçant un tramway ou train')],
          ['gratuit / sans frais', b('free of charge', 'qui ne coûte rien à payer')],
        ],
      ),
      doc(
        DOC_CPAM_EMAIL,
        b('What happens if the person does NOT upload the RIB and work certificate by Friday?', 'Que se passe-t-il si la personne ne dépose pas son RIB et son attestation avant vendredi ?'),
        [
          b('Processing of her medical reimbursement will be paused until she sends them', 'Le traitement de son remboursement sera suspendu jusqu’à réception des pièces'),
          b('Her carte Vitale will be permanently cancelled immediately', 'Sa carte Vitale sera définitivement supprimée dès samedi'),
          b('She must go in person to pay a fine at the pharmacy', 'Elle devra payer une amende en personne à la pharmacie'),
          b('The bank will automatically mail the documents on Saturday', 'La banque enverra automatiquement les papiers samedi'),
        ],
        {
          timer: 35,
          explain: b('« Passé ce délai, le traitement de votre demande sera suspendu… » clearly means paused until documents arrive.', 'La phrase « sera suspendu jusqu’à réception des pièces » indique une pause temporaire du dossier.'),
        },
      ),
      hear(
        'Bonjour monsieur Bernard, c’est le cabinet médical Pasteur. Le docteur doit annuler votre rendez-vous de mardi à quatorze heures trente. Pouvons-nous vous proposer jeudi matin à neuf heures quinze ? Merci de rappeler avant ce soir.',
        b('When is the clinic offering the new appointment?', 'Quel nouveau créneau le cabinet médical propose-t-il ?'),
        [
          b('Thursday morning at 9:15 a.m.', 'Jeudi matin à 9 h 15'),
          b('Tuesday afternoon at 2:30 p.m.', 'Mardi après-midi à 14 h 30'),
          b('Thursday evening at 7:15 p.m.', 'Jeudi soir à 19 h 15'),
          b('Friday morning at 9:30 a.m.', 'Vendredi matin à 9 h 30'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('Tuesday 14:30 is the CANCELLED slot; the new proposal is Thursday morning at 9:15 (« jeudi matin à neuf heures quinze »).', 'Mardi 14 h 30 est annulé ; la nouvelle proposition est jeudi matin à 9 h 15.'),
        },
      ),
      hear(
        'Information trafic sur le réseau de Nantes : en raison de travaux avenue Jean-Jaurès, la ligne deux du tramway ne circule plus entre Commerce et Gare Sud aujourd’hui. Des navettes gratuites assurent le trajet toutes les dix minutes.',
        b('How can passengers travel between Commerce and Gare Sud today?', 'Comment les voyageurs peuvent-ils faire le trajet entre Commerce et Gare Sud aujourd’hui ?'),
        [
          b('By free replacement shuttle buses every ten minutes', 'Par des navettes gratuites toutes les dix minutes'),
          b('By taking tram line 2 as usual without stopping', 'En prenant la ligne 2 du tramway comme d’habitude'),
          b('Only on foot because no buses are running today', 'Uniquement à pied car aucun bus ne circule'),
          b('By buying a special weekend train ticket at Gare Sud', 'En achetant un billet spécial de train à Gare Sud'),
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('Notice « ne circule plus » (tram stopped) + « Des navettes gratuites assurent le trajet toutes les dix minutes ».', 'Le tramway « ne circule plus » sur ce tronçon ; des « navettes gratuites » assurent la liaison.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The desk used to hand out paper forms, but no longer does so.', 'Le guichet donnait autrefois des formulaires papier, mais n’en donne plus maintenant.'),
          b('The desk still hands out paper forms until five o’clock.', 'Le guichet donne encore des formulaires papier jusqu’à 17 heures.'),
          b('The desk is closed because nobody works there.', 'Le guichet est fermé parce qu’aucun employé ne travaille.'),
          b('The desk will start giving paper forms next week.', 'Le guichet commencera à distribuer des formulaires la semaine prochaine.'),
        ],
        {
          fr: '« Depuis janvier, la mairie ne distribue plus de dossiers papier à l’accueil. »',
          explain: b('« Ne… plus » always marks a change from past practice to no longer happening.', '« Ne… plus » marque la fin d’une pratique qui existait avant.'),
        },
      ),
      conj(
        'devoir',
        b('Present tense (rules and obligations on signs and forms)', 'Présent (règles et obligations sur les avis)'),
        [
          ['je', 'dois'],
          ['tu', 'dois'],
          ['il / elle', 'doit'],
          ['nous', 'devons'],
          ['vous', 'devez'],
          ['ils / elles', 'doivent'],
        ],
        {
          given: [0, 4],
          explain: b('Singular stem doi- (dois, dois, doit), plural dev- (devons, devez) and doiv- (doivent).', 'Radical en doi- au singulier, dev- à nous/vous et doiv- à ils/elles.'),
        },
      ),
      gap(
        P.completeText,
        'Le rendez-vous de mardi est ___. Nous pouvons vous recevoir jeudi matin à 9 h 15. Vous ___ rappeler la secrétaire ___ ce soir.',
        [['annulé'], ['devez'], ['avant']],
        {
          choices: [
            ['annulé', 'gratuit', 'ouvert'],
            ['devez', 'devons', 'doit'],
            ['avant', 'depuis', 'pendant'],
          ],
          explain: b('« est annulé » (is cancelled), « vous devez » (you must), « avant ce soir » (before tonight).', 'Enchaînement exact : « annulé », « devez » avec vous et « avant » pour l’échéance.'),
        },
      ),
      dict(
        'Merci de déposer votre attestation sur votre compte avant vendredi.',
        {
          voice: 'f',
          hint: b('Watch acute accents on déposer and double -tt- in attestation.', 'Attention aux accents aigus de déposer et aux deux t de attestation.'),
        },
      ),
      ord(
        P.order,
        'Le bureau ferme exceptionnellement à midi vendredi.',
        {
          tr: b('The office closes exceptionally at noon on Friday.', 'Le bureau ferme exceptionnellement à midi vendredi.'),
          extra: ['toujours'],
          explain: b('Subject (Le bureau) + verb (ferme) + adverb (exceptionnellement) + time (à midi vendredi).', 'Sujet + verbe + adverbe + heure et jour.'),
        },
      ),
    ],
    [
      b('In single-play Listening, never freeze after missing one number: catch the final confirmation and select an option.', 'En CO à écoute unique, ne bloquez jamais sur un mot : écoutez la confirmation finale et cochez sans laisser de vide.'),
      b('Distinguish ne… plus (no longer) from ne… pas encore (not yet) on administrative notices.', 'Distinguez bien « ne… plus » (supprimé) de « ne… pas encore » (pas prêt pour l’instant).'),
      b('Know the irregular stems of devoir (dois, devons, doivent) to understand every rule and deadline.', 'Maîtrisez les formes de « devoir » pour comprendre toute consigne officielle.'),
    ],
    [
      ['suspendu', b('paused / temporarily put on hold', 'arrêté provisoirement en attendant un papier')],
      ['un cabinet médical', b('a doctor’s office / clinic', 'lieu où consulte un médecin')],
      ['en raison de', b('because of / due to (formal)', 'à cause de, sur les annonces officielles')],
      ['un trajet', b('a trip / route', 'parcours d’un point à un autre')],
      ['confirmer', b('to confirm', 'dire officiellement que l’on accepte')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-tr-01-l3-eo-two-sections-roleplay', 'tef26-tr-01-l3-eo-deux-sections-jeux-de-role'],
    b('TEF IRN Oral Lab: Sec A Info Call & Sec B Friend Chat', 'Atelier oral TEF IRN : appel Sec A et échange Sec B'),
    b('Practice the 10-minute TEF IRN speaking format: ask clear missing questions using vous in Section A, then persuade a friend using tu in Section B.', 'S’entraîner aux 10 minutes d’oral du TEF IRN : poser des questions utiles au vouvoiement en Sec A et inviter un ami au tutoiement en Sec B.'),
    [
      b('Switch cleanly between formal vous (Section A) and informal tu (Section B)', 'Passer nettement du vouvoiement poli (Sec A) au tutoiement amical (Sec B)'),
      b('Spot missing details in a municipal ad and avoid asking facts already printed', 'Repérer les manques d’une annonce municipale sans redemander ce qui est écrit'),
      b('Give simple personal reasons and polite reactions across both oral role-plays', 'Réagir poliment et donner des raisons simples dans les deux jeux de rôle'),
    ],
    13,
    [
      card(
        b('TEF IRN Speaking (~10 minutes): Two contrasting roles', 'Expression orale TEF IRN (~10 minutes) : deux rôles opposés'),
        b(
          'Even in the shorter 10-minute TEF IRN oral exam, you still perform **both sections**:\n• **Section A (~4 min)**: You call a service/advertiser to ask **missing practical questions** politely using **vous** (*Quel est le tarif ? / Faut-il réserver ?*).\n• **Section B (~6 min)**: You chat with a **friend** using **tu** to propose a plan, explain why it fits them, and reassure simple doubts (*Ça te dirait de venir ? / Ne t’inquiète pas, c’est gratuit !*).',
          'Même sur le format compact de **10 minutes** du TEF IRN, vous passez **les deux sections** :\n• **Section A (~4 min)** : vous appelez un accueil ou annonceur pour poser des **questions pratiques manquantes** au **vouvoiement** (*Quel est le tarif ? / Faut-il réserver ?*).\n• **Section B (~6 min)** : vous parlez à un **ami** avec **tu** pour lui proposer une activité et lever ses petites hésitations (*Ça te dirait de venir ? / Ne t’inquiète pas !*).',
        ),
        {
          ex: [
            ['Bonjour Madame, je vous appelle au sujet des ateliers du samedi.', b('Section A (polite vous to a municipal desk).', 'Section A : accueil poli au vouvoiement.')],
            ['Salut Sami, ça te dirait d’aller à la journée vélo samedi matin ?', b('Section B (friendly tu to a close friend).', 'Section B : invitation directe au tutoiement.')],
          ],
        },
      ),
      flash(
        b('A2 speaking stems for Section A and Section B', 'Formules clés A2 pour Section A et Section B'),
        [
          ['Je vous appelle au sujet de…', b('I am calling you regarding… (Sec A)', 'ouvre poliment un appel de renseignements')],
          ['Est-ce qu’il faut s’inscrire à l’avance ?', b('Do we need to register in advance? (Sec A)', 'question pratique sur les modalités')],
          ['Quel est le tarif exact ?', b('What is the exact fee? (Sec A)', 'demande le prix absent d’une affiche')],
          ['Ça te dirait de venir avec moi ?', b('Would you like to come with me? (Sec B)', 'propose une sortie à un ami avec tu')],
          ['Ne t’inquiète pas, c’est facile !', b('Don’t worry, it’s easy! (Sec B)', 'rassure un ami qui hésite')],
          ['Merci beaucoup pour ces précisions.', b('Thank you very much for these details. (Sec A)', 'clôt l’appel avec politesse')],
        ],
      ),
      doc(
        DOC_MAIRIE_FRENCH_CLASS,
        b('Read this Lille neighborhood notice. Which two details are MISSING and ideal to ask in Section A?', 'Lisez cette affiche de Lille. Quelles deux informations MANQUENT et sont idéales à demander en Section A ?'),
        [
          b('The fee (free or paid) and the exact start/end clock times', 'Le tarif (gratuit ou payant) et les horaires précis de début et de fin'),
          b('The city and the day of the week', 'La ville et le jour de la semaine'),
          b('The maximum group size and the general topic', 'La taille du groupe et le thème général'),
          b('The name of the social center', 'Le nom du centre social'),
        ],
        {
          timer: 35,
          explain: b('Saturday mornings, Vauban center in Lille, 10 people max, and online services topic are printed. Price and exact clock hours are missing!', 'Le samedi matin, le centre Vauban à Lille, 10 personnes et le thème sont écrits : demandez le prix et l’heure exacte !'),
        },
      ),
      hear(
        'Oui bonjour, les ateliers sont entièrement gratuits pour les habitants du quartier. Ils ont lieu de dix heures à midi, mais il faut apporter une pièce d’identité pour la première séance.',
        b('What requirement must a participant bring to the first session?', 'Que faut-il obligatoirement apporter lors de la première séance ?'),
        [
          b('An ID document (and classes are free from 10 a.m. to noon)', 'Une pièce d’identité (pour des séances gratuites de 10 h à midi)'),
          b('Twenty euros in cash and a personal laptop', 'Vingt euros en espèces et un ordinateur personnel'),
          b('A signed letter from an employer in Paris', 'Une lettre signée d’un employeur à Paris'),
          b('A medical certificate before entering the building', 'Un certificat médical avant d’entrer dans le bâtiment'),
        ],
        {
          voice: 'm2',
          timer: 30,
          explain: b('Listen for « entièrement gratuits », « de dix heures à midi », and « apporter une pièce d’identité ».', 'Notez : atelier gratuit, de 10 h à midi, et pièce d’identité demandée la première fois.'),
        },
      ),
      dlg(
        b('Section A Call: Asking about Lille workshops', 'Appel Section A : renseignements sur les ateliers à Lille'),
        b('Call Mme Laurent at the Vauban center. Keep polite vous and ask only missing details.', 'Appelez Mme Laurent au centre Vauban. Gardez le vouvoiement et posez des questions absentes de l’affiche.'),
        [['Vous', 'm'], ['Mme Laurent', 'f']],
        [
          [0, { options: ['Allô, bonjour Madame ! Je vous appelle au sujet des ateliers numériques du samedi. Vous avez un moment ?', 'Salut ! C’est dans quelle ville ces ateliers ?', 'Donnez-moi les horaires tout de suite.'], explain: b('Open politely with vous and do not ask the city (Lille) or day (Saturday), which are already printed.', 'Saluez poliment avec vous sans redemander la ville ou le jour déjà indiqués.') }],
          [1, 'Allô, bonjour Monsieur ! Oui bien sûr, je vous écoute.', 'Hello Sir! Yes of course, go ahead.'],
          [0, { options: ['Merci ! Pouvez-vous me dire à quelle heure commence l’atelier et quel est le tarif, s’il vous plaît ?', 'L’atelier accepte combien de personnes maximum ?', 'C’est au centre social Vauban ?'], explain: b('Start time and fee are missing from the notice, unlike group size (10) and center name (Vauban).', 'Heure précise et tarif manquent sur l’affiche, contrairement au nombre de places et au lieu.') }],
          [1, 'C’est de dix heures à midi et c’est gratuit pour les habitants. Pensez juste à prendre une pièce d’identité.', 'It runs from ten to noon and it is free for residents. Just remember to bring an ID.'],
          [0, { options: ['C’est parfait, merci beaucoup pour ces précisions ! Bonne journée, Madame.', 'Tu es sûre que c’est gratuit ? Salut !', 'Quel jour a lieu l’atelier ?'], explain: b('Acknowledge the reply and close politely using vous (« Bonne journée, Madame »).', 'Remerciez poliment au vouvoiement et concluez chaleureusement.') }],
        ],
        true,
      ),
      dlg(
        b('Section B Chat: Inviting your friend Sami', 'Dialogue Section B : inviter votre ami Sami'),
        b('Persuade your friend Sami (always use tu!) to come with you to Saturday’s free French & digital workshop.', 'Encouragez votre ami Sami (utilisez bien tu !) à venir avec vous à l’atelier gratuit du samedi.'),
        [['Vous', 'm'], ['Sami', 'm2']],
        [
          [0, { options: ['Salut Sami ! Tu sais, j’ai trouvé un atelier super utile samedi matin pour gérer nos papiers en ligne. Ça te dirait de venir avec moi ?', 'Bonjour Monsieur Sami, veuillez lire cette affiche de la mairie de Lille.', 'Il faut absolument venir samedi parce que j’ai peur d’y aller seul.'], explain: b('Warm friend tone with tu, clear practical benefit, and open question.', 'Tutoiement amical, avantage concret et invitation ouverte.') }],
          [1, 'Franchement, je ne sais pas trop… Je suis un peu timide en groupe et je n’ai pas envie de payer cher.', 'Honestly, I am not sure… I am a bit shy in groups and I don’t want to pay a lot.'],
          [0, { options: ['Ne t’inquiète pas ! Il n’y a que dix personnes, l’animateur est très patient et en plus c’est entièrement gratuit.', 'Tu as tort d’être timide, tout le monde doit parler fort dès la première minute !', 'Bon, reste chez toi alors si tu n’as pas envie de sortir.'], explain: b('Reassure Sami gently on both fears: small friendly group of 10 and completely free!', 'Rassurez-le directement sur ses deux craintes : petit groupe de 10 personnes et entrée gratuite !') }],
          [1, 'Ah, si c’est gratuit et en petit groupe, d’accord, on essaie ensemble ce samedi à dix heures !', 'Oh, if it is free and in a small group, okay, let’s try it together this Saturday at ten!'],
        ],
        false,
      ),
      sort(
        b('Sort each sentence into Section A (Polite Vous Call) or Section B (Friendly Tu Persuasion).', 'Classez chaque phrase : Section A (appel poli au vous) ou Section B (persuasion amicale au tu).'),
        [b('Section A (Polite Vous)', 'Section A (Vouvoiement)'), b('Section B (Friendly Tu)', 'Section B (Tutoiement)')],
        [
          ['Bonjour Madame, je vous appelle au sujet de votre annonce.', 0],
          ['Tu verras, ça va vraiment nous aider pour la CAF !', 1],
          ['Pouvez-vous me préciser la date limite d’inscription ?', 0],
          ['Ça te dirait qu’on y aille ensemble samedi matin ?', 1],
          ['Merci beaucoup pour votre aide, bonne journée !', 0],
          ['Ne t’inquiète pas, on peut partir plus tôt si tu es fatigué.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Excusez-moi, est-ce qu’il ___ s’inscrire à l’avance ou peut-on venir directement sur ___ ?',
        [['faut'], ['place']],
        {
          choices: [
            ['faut', 'doit', 'peut'],
            ['place', 'temps', 'téléphone'],
          ],
          explain: b('« Est-ce qu’il faut… » (is it necessary to…) and « sur place » (on site / in person).', 'Formules usuelles : « est-ce qu’il faut » et « sur place ».'),
        },
      ),
      say(
        'Excusez-moi madame, est-ce qu’il faut réserver une place avant samedi ?',
        b('Excuse me madam, do we need to reserve a spot before Saturday?', 'Excusez-moi madame, est-ce qu’il faut réserver une place avant samedi ?'),
        { tip: b('Raise your intonation at the end of « samedi ? » so the question sounds clear.', 'Montez légèrement la voix sur « samedi ? » pour marquer la question.') },
      ),
      say(
        'Ne t’inquiète pas, c’est gratuit et nous ne serons que dix personnes !',
        b('Don’t worry, it is free and there will only be ten of us!', 'Ne t’inquiète pas, c’est gratuit et nous ne serons que dix personnes !'),
        { tip: b('Keep a warm, reassuring rhythm for Section B.', 'Gardez un ton rassurant et amical comme dans la section B.') },
      ),
      ord(
        P.order,
        'Est-ce que l’inscription est gratuite pour les habitants ?',
        {
          tr: b('Is registration free for residents?', 'Est-ce que l’inscription est gratuite pour les habitants ?'),
          extra: ['tu'],
          explain: b('« Est-ce que » + subject (l’inscription) + verb (est) + adjective (gratuite) + complement.', 'Question totale polie : Est-ce que + sujet + verbe + adjectif + complément ?'),
        },
      ),
    ],
    [
      b('In TEF IRN EO Section A, use polite vous and ask only details NOT already printed in the ad.', 'En EO Section A, utilisez « vous » et demandez uniquement les informations absentes du document.'),
      b('In TEF IRN EO Section B, switch immediately to friendly tu, highlight personal benefits, and reassure worries.', 'En EO Section B, passez au « tu » amical, montrez l’utilité pour votre ami et rassurez ses doutes.'),
      b('Acknowledge replies (« C’est noté, merci ! ») instead of firing dry questions one after another.', 'Accusez toujours réception (« C’est noté, merci ! ») entre deux questions.'),
    ],
    [
      ['au sujet de', b('regarding / about (formal)', 'à propos de, pour introduire le motif d’un appel')],
      ['sur place', b('on site / in person there', 'directement au lieu indiqué, sans passer par internet')],
      ['un animateur', b('a workshop leader / facilitator', 'personne qui guide un groupe pendant une activité')],
      ['s’inscrire à l’avance', b('to sign up ahead of time', 'donner son nom avant le début de la séance')],
      ['rassurer', b('to reassure / calm worries', 'enlever les craintes de quelqu’un')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-tr-01-l4-ee-a2-writing-workshop', 'tef26-tr-01-l4-atelier-expression-ecrite-a2'],
    b('TEF IRN Writing Workshop: Past Events & Clear Messages', 'Atelier Expression Écrite : récit au passé et message clair'),
    b('Build clean A2 writing across ~30 minutes: chain past actions accurately without copying the prompt and proofread accents and auxiliaries.', 'Réussir l’Expression Écrite en ~30 minutes : enchaîner un récit au passé sans recopier l’amorce et vérifier accents et auxiliaires.'),
    [
      b('Manage the 30-minute TEF IRN writing block calmly across both tasks', 'Répartir calmement les 30 minutes d’Expression Écrite entre les deux tâches'),
      b('Combine passe compose actions with simple imparfait scene setting', 'Alterner passé composé pour les actions et imparfait simple pour le décor'),
      b('Draft and self-check an 85-130 word A2 continuation of a Bordeaux post-office lead', 'Rédiger et relire une suite A2 de 85 à 130 mots sur le bureau de poste de Bordeaux'),
    ],
    13,
    [
      tip(
        b('How to spend your ~30 minutes in TEF IRN Writing', 'Comment gérer vos ~30 minutes en Expression Écrite TEF IRN'),
        b(
          'In TEF IRN EE, you write **two concise tasks in ~30 minutes** (a short story continuation + a practical reaction/message). Do not freeze trying to use B2 vocabulary:\n• Spend **2 minutes** listing Who, What, Next, Ending.\n• Write **3 short, clean paragraphs** using *D’abord*, *Ensuite*, *Finalement*.\n• Save **3 minutes at the end** to check **avoir vs être**, **-é accents**, and **spelling of common nouns**.',
          'En EE du TEF IRN, vous réalisez **deux écrits courts en ~30 minutes** (suite d’un récit + message ou réaction pratique). Ne cherchez pas de phrases compliquées :\n• Prenez **2 minutes** pour noter Qui, Quoi, Suite, Fin.\n• Rédigez **3 courts paragraphes** avec *D’abord*, *Ensuite*, *Finalement*.\n• Gardez **3 minutes** à la fin pour vérifier **avoir/être**, **accents en -é** et **accords simples**.',
        ),
      ),
      card(
        b('A2 Past-Tense Toolkit: Action vs Background', 'Boîte à outils du passé A2 : action ou décor'),
        b(
          'Examiners check right away whether your story stays cleanly in past tenses:',
          'Le jury vérifie tout de suite si votre récit reste cohérent au passé :',
        ),
        {
          table: {
            head: [b('Tense', 'Temps'), b('Job in your story', 'Rôle dans le récit'), b('Clean A2 example', 'Exemple A2 sûr')],
            rows: [
              ['Passé composé (avoir)', b('Main sequence of actions', 'Actions successives'), 'Elle a remarqué le dossier.'],
              ['Passé composé (être)', b('Movement / arrival / return', 'Déplacements (sortir, revenir)'), 'Il est revenu dix minutes après.'],
              ['Imparfait', b('Background / feeling / waiting', 'Situation ou attente'), 'Personne ne répondait dans la salle.'],
            ],
          },
        },
      ),
      doc(
        DOC_POST_LEAD,
        b('Which opening sentence continues this Bordeaux post-office story WITHOUT repeating the prompt?', 'Quelle première phrase poursuit ce récit de Bordeaux SANS recopier l’amorce ?'),
        [
          b('D’abord, l’homme est sorti rapidement sur le trottoir pour parler au calme, mais il a oublié sa chemise cartonnée sur le bureau.', 'D’abord, l’homme est sorti rapidement sur le trottoir pour parler au calme, mais il a oublié sa chemise cartonnée sur le bureau.'),
          b('Hier à 15 h 30 à Bordeaux, un jeune père a posé son dossier à la poste avant de téléphoner.', 'Hier à 15 h 30 à Bordeaux, un jeune père a posé son dossier à la poste avant de téléphoner.'),
          b('J’aime beaucoup aller à la poste de Bordeaux parce que les employés travaillent vite.', 'J’aime beaucoup aller à la poste de Bordeaux parce que les employés travaillent vite.'),
          b('Demain après-midi, le père de famille achètera des timbres et rentrera chez lui.', 'Demain après-midi, le père de famille achètera des timbres et rentrera chez lui.'),
        ],
        {
          timer: 35,
          explain: b('Option 1 moves the story forward immediately in the past tense; Option 2 repeats the lead, Option 3 goes off-topic, and Option 4 jumps to the future.', 'La première option fait avancer l’action au passé ; la deuxième recopie l’amorce et les suivantes changent de sujet ou de temps.'),
        },
      ),
      mc(
        P.form,
        [
          'Comme personne ne répondait, l’employée a ouvert le dossier pour chercher un numéro.',
          'Comme personne ne répond, l’employée a ouvri le dossier pour chercher un numéro.',
          'Comme personne n’a répondu, l’employée est ouvert le dossier pour chercher un numéro.',
          'Personne ne répondait pas, alors l’employée ouvrait le dossier.',
        ],
        {
          fr: 'Quelle phrase combine correctement imparfait de situation, auxiliaire avoir et participe irrégulier d’ouvrir ?',
          explain: b('« Personne ne répondait » (imparfait background, no extra pas!) + « a ouvert » (avoir + irregular participle ouvert).', '« Personne ne répondait » (sans « pas ») suivi de « a ouvert » (auxiliaire avoir et participe ouvert).'),
        },
      ),
      conj(
        'prendre',
        b('Passé composé (used for taking a ticket, bus, or documents)', 'Passé composé (prendre un ticket, le tramway ou un dossier)'),
        [
          ['j’', 'ai pris'],
          ['tu', 'as pris'],
          ['il / elle', 'a pris'],
          ['nous', 'avons pris'],
          ['vous', 'avez pris'],
          ['ils / elles', 'ont pris'],
        ],
        {
          given: [0, 3],
          explain: b('Prendre uses auxiliary avoir + irregular participle « pris » across all persons.', 'Prendre se conjugue avec l’auxiliaire avoir et le participe irrégulier « pris ».'),
        },
      ),
      gap(
        P.completeText,
        'Cinq minutes plus tard, la guichetière ___ les documents rouges. Le client ___ dix minutes après et l’___ chaleureusement.',
        [['a remarqué'], ['est revenu'], ['a remerciée']],
        {
          choices: [
            ['a remarqué', 'remarque', 'est remarqué'],
            ['est revenu', 'a revenu', 'revient'],
            ['a remerciée', 'remercie', 'est remercié'],
          ],
          explain: b('« a remarqué » (avoir), « est revenu » (movement verb revenir takes être!), and « a remerciée » (remercier + avoir).', '« a remarqué » (avoir), « est revenu » (être pour revenir) et « a remerciée » (avoir + accord féminin avec l’).'),
        },
      ),
      pairs(
        P.match,
        [
          ['D’abord', b('First / To begin with', 'au tout début de la suite')],
          ['Quelques minutes plus tard', b('A few minutes later', 'peu de temps après')],
          ['Heureusement', b('Fortunately / Luckily', 'par chance')],
          ['Finalement', b('Finally / In the end', 'pour conclure le récit')],
          ['soulagé', b('relieved (masculine)', 'rassuré après une inquiétude')],
        ],
      ),
      ord(
        P.order,
        'Finalement, l’employée a appelé le client sur son téléphone.',
        {
          tr: b('Finally, the clerk called the customer on his phone.', 'Finalement, l’employée a appelé le client sur son téléphone.'),
          extra: ['demain'],
          explain: b('Time connector (Finalement,) + subject (l’employée) + passé composé (a appelé) + object + location/tool.', 'Connecteur + sujet + passé composé + complément.'),
        },
      ),
      dict(
        'Le client soulagé est revenu dix minutes après pour récupérer son dossier.',
        {
          voice: 'm',
          hint: b('Notice « est revenu » (auxiliary être) and acute accents on soulagé and récupérer.', 'Attention à l’auxiliaire être dans « est revenu » et aux accents de soulagé / récupérer.'),
        },
      ),
      sort(
        b('Sort each writing choice into Strong A2 TEF IRN Move or Common Point-Losing Mistake.', 'Classez chaque choix de rédaction : Bon réflexe A2 ou Erreur fréquente.'),
        [b('Strong A2 Move', 'Bon réflexe A2'), b('Point-Losing Mistake', 'Erreur fréquente')],
        [
          ['Enchaîner trois étapes claires : D’abord, Ensuite, Finalement.', 0],
          ['Recopier les deux premières lignes du sujet pour allonger le texte.', 1],
          ['Relire les auxiliaires avoir/être et les accents en -é.', 0],
          ['Passer brusquement au futur ou au présent au milieu du récit.', 1],
        ],
      ),
      write(
        b('Guided Writing: Continue the Bordeaux Post Office Story (85-130 words)', 'Atelier écrit : poursuivre la brève du bureau de poste (85-130 mots)'),
        b(
          'Continue directly from the lead:\n*"Hier après-midi, vers 15 h 30, au bureau de poste de Bordeaux, un jeune père de famille a posé son dossier sur le comptoir avant de répondre à un appel urgent…"* \n\nWrite 85-130 words across 3 short paragraphs using D’abord, Ensuite, and Finalement in clean past tenses.',
          'Poursuivez directement l’amorce :\n*« Hier après-midi, vers 15 h 30, au bureau de poste de Bordeaux, un jeune père de famille a posé son dossier sur le comptoir avant de répondre à un appel urgent… »* \n\nRédigez 85 à 130 mots en 3 courts paragraphes avec D’abord, Ensuite et Finalement au passé.',
        ),
        85,
        130,
        [
          b('Continues directly after "un appel urgent..." without copying the prompt', 'Reprend directement après « un appel urgent... » sans recopier le sujet'),
          b('Uses 3 clean chronological paragraphs (D’abord / Ensuite / Finalement)', 'Enchaîne 3 paragraphes nets avec D’abord, Ensuite et Finalement'),
          b('Keeps past tenses consistent (avoir/être + imparfait) between 85 and 130 words', 'Maintient les temps du passé justes et respecte 85 à 130 mots'),
        ],
        'D’abord, l’homme est sorti rapidement sur le trottoir pour parler au calme, mais il a oublié la chemise cartonnée sur le bureau. Cinq minutes plus tard, la guichetière a remarqué les documents rouges et a demandé aux clients présents qui en était le propriétaire.\n\nEnsuite, comme personne ne répondait, elle a ouvert le dossier avec précaution pour trouver un numéro de téléphone. Elle a tout de suite vu une facture d’électricité récente et a appelé le père de famille avant qu’il ne prenne le tramway.\n\nFinalement, le client soulagé est revenu au guichet dix minutes après. Il a chaleureusement remercié l’employée attentive et a enfin envoyé sa demande à temps.',
        {
          phrases: ['D’abord,', 'Cinq minutes plus tard,', 'Ensuite,', 'avec précaution', 'Finalement,', 'a chaleureusement remercié'],
          modelNote: b('Notice the 109-word 3-paragraph arc: forgotten folder -> telephone search -> happy return in time, keeping simple A2 grammar crisp and natural.', 'Ce modèle de 109 mots déroule trois étapes nettes (oubli, recherche téléphonique, retour à temps) avec une grammaire A2 propre et vivante.'),
        },
      ),
    ],
    [
      b('Spend 2 minutes planning Who, What, Next, Ending before typing in TEF IRN EE.', 'Prenez 2 minutes pour noter Qui, Quoi, Suite et Fin avant d’écrire.'),
      b('Use passé composé for sequential actions (a ouvert, est revenu) and imparfait for background (personne ne répondait).', 'Alternez passé composé pour l’action et imparfait simple pour la situation.'),
      b('Reserve 3 final minutes to verify avoir vs être, -é accents, and word count.', 'Gardez 3 minutes de relecture pour vérifier avoir/être, accents en -é et nombre de mots.'),
    ],
    [
      ['une chemise cartonnée', b('a cardboard folder', 'pochette rigide pour ranger des papiers')],
      ['la guichetière', b('female counter clerk', 'employée travaillant au guichet')],
      ['une facture d’électricité', b('an electricity bill (classic proof of address)', 'facture utile comme justificatif de domicile')],
      ['à temps', b('on time / before the deadline', 'avant qu’il ne soit trop tard')],
      ['attentif / attentive', b('attentive / observant', 'qui fait bien attention aux détails')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-tr-01-l5-graded-tef-irn-a2-exam', 'tef26-tr-01-l5-devoir-note-tef-irn-a2'],
    b('Graded TEF Assignment: TEF IRN A2 4-Skill Mock', 'Devoir noté type TEF : simulation TEF IRN A2 (4 compétences)'),
    b('Complete a graded 4-skill TEF IRN A2 mock covering CAF reading, single-play transit & work audio, rule verification, dictation, conjugation, and a live Section A call.', 'Réussir un devoir noté TEF IRN A2 complet : lecture CAF, écoutes uniques transports/travail, règles 2026, dictée, conjugaison et appel Section A.'),
    [
      b('Answer timed A2 Reading (CE) and single-play Listening (CO) items without hesitation', 'Réussir des questions chronométrées de CE et de CO à écoute unique sans hésiter'),
      b('Demonstrate accurate control of polite modals, past auxiliaries, and spelling', 'Maîtriser verbes de modalité, auxiliaires du passé et orthographe de base'),
      b('Execute a complete 4-turn TEF IRN Section A phone inquiry with polite closing', 'Mener un appel complet de Section A du début à la prise de congé polie'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: TEF IRN A2 4-Skill Verification', 'Devoir noté type TEF : validation complète TEF IRN A2'),
        b(
          '**2026 Exam Protocol**: Complete **8 timed graded tasks** across Reading (CE), Listening (CO, single-play), grammar, dictation, and conjugation, then complete the **capstone TEF IRN Section A phone call** and spoken confirmation. Remember: **zero negative marking** on MCQs, and balanced A2 performance across all 4 skills secures your *carte de séjour pluriannuelle*.',
          '**Protocole d’examen 2026** : réalisez d’abord les **8 exercices notés** (CE, CO à écoute unique, grammaire, dictée et conjugaison), puis menez à bien l’**appel téléphonique de synthèse en Section A** et la prise de parole finale. Zéro point négatif en QCM : vise l’équilibre A2 dans les quatre compétences.',
        ),
      ),
      doc(
        DOC_CAF_NOTICE,
        b('Timed CE Check: If a resident changes address on April 2, what must they do according to the CAF notice?', 'Sous chrono CE : si un habitant déménage le 2 avril, que doit-il faire selon cet avis de la CAF ?'),
        [
          b('Report the new address within fifteen days (and upload quarterly income by March 25)', 'Signaler le changement d’adresse dans les quinze jours (et déclarer ses revenus au plus tard le 25 mars)'),
          b('Wait until the next quarterly income declaration three months later', 'Attendre la prochaine déclaration trimestrielle trois mois plus tard'),
          b('Come only on Saturdays between 9:00 and 12:00 at counter B', 'Venir uniquement le samedi matin de 9 h 00 à 12 h 00 au guichet B'),
          b('Mail a handwritten letter without checking caf.fr', 'Envoyer une lettre manuscrite sans consulter caf.fr'),
        ],
        {
          timer: 40,
          explain: b('Notice the exact deadline: « signalez-le dans les quinze jours » and walk-in desk hours Tuesday/Thursday 9:00-12:00.', 'L’avis précise : signalement dans les quinze jours et permanence le mardi et le jeudi (pas le samedi).'),
        },
      ),
      hear(
        'Mesdames et messieurs, le train régional à destination de Grenoble partira exceptionnellement du quai D au lieu du quai B à onze heures vingt. Merci de vous diriger vers le passage souterrain.',
        b('Timed CO Check: Where must passengers going to Grenoble go?', 'Sous chrono CO : où doivent se rendre les voyageurs à destination de Grenoble ?'),
        [
          b('Through the underpass toward platform D instead of platform B', 'Par le passage souterrain vers le quai D au lieu du quai B'),
          b('Directly to platform B because the train leaves early', 'Directement au quai B car le train part en avance'),
          b('To the bus station outside because the train is cancelled', 'À la gare routière dehors car le train est supprimé'),
          b('To counter D inside the ticket hall at noon', 'Au guichet D dans le hall des billets à midi'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('Catch « partira exceptionnellement du quai D au lieu du quai B » and « passage souterrain ».', 'Repérez le changement : quai D au lieu du quai B via le passage souterrain.'),
        },
      ),
      hear(
        'Salut Karim, c’est Paul de l’équipe du matin. Demain vendredi, le chef demande de commencer à sept heures trente au lieu de huit heures. N’oublie pas ton badge de sécurité à l’entrée.',
        b('Timed CO Check: What two things does Paul tell Karim about Friday?', 'Sous chrono CO : quelles deux informations Paul donne-t-il à Karim pour vendredi ?'),
        [
          b('Start at 7:30 instead of 8:00 and remember his security badge', 'Commencer à 7 h 30 au lieu de 8 h 00 et ne pas oublier son badge de sécurité'),
          b('Come at 8:30 and leave his badge with the manager', 'Arriver à 8 h 30 et laisser son badge au responsable'),
          b('Take Friday morning off and work on Saturday instead', 'Prendre sa matinée de vendredi et travailler samedi'),
          b('Meet Paul at 7:00 p.m. for an evening safety meeting', 'Retrouver Paul à 19 h 00 pour une réunion de sécurité'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('« commencer à sept heures trente au lieu de huit heures » + « N’oublie pas ton badge de sécurité ».', 'Deux points clés : nouvel horaire à 7 h 30 et badge de sécurité obligatoire.'),
        },
      ),
      mc(
        P.best,
        [
          b('Spend the final 2 minutes clicking a choice for every unanswered item since wrong answers carry zero penalty.', 'Utiliser les 2 dernières minutes pour cocher une réponse à chaque question vide car il n’y a aucun point négatif.'),
          b('Leave blank any question you are unsure about so you do not lose points.', 'Laisser vides les questions incertaines pour éviter des points négatifs.'),
          b('Focus only on Reading and Listening because Writing and Speaking are optional in 2026.', 'Ne travailler que la CE et la CO car l’EE et l’EO sont facultatives en 2026.'),
          b('Replay difficult Listening clips a second time if your score is close to A2.', 'Réécouter les extraits de CO une seconde fois en fin d’épreuve.'),
        ],
        {
          fr: 'Quel réflexe rapporte le plus de points sûrs le jour du TEF IRN 2026 ?',
          timer: 30,
          explain: b('Zero negative marking applies across CE and CO, CO plays only once, and all 4 skills are mandatory in 2026.', 'Aucun point négatif en CE/CO : aucune case ne doit rester vide ; l’écoute reste unique et les 4 épreuves sont obligatoires.'),
        },
      ),
      gap(
        P.completeText,
        'Bonjour Madame, ___ j’ai déjà déposé mon dossier en ligne, je ___ avoir une confirmation écrite pour mon ___ de demain.',
        [['comme'], ['voudrais'], ['rendez-vous']],
        {
          choices: [
            ['comme', 'quand', 'pendant'],
            ['voudrais', 'veux', 'vouloir'],
            ['rendez-vous', 'horaire', 'guichet'],
          ],
          explain: b('Polite cause (« comme » = since), polite modal (« je voudrais » = I would like), and noun (« rendez-vous »).', 'Cause polie « comme », formule de courtoisie « je voudrais » et « rendez-vous ».'),
        },
      ),
      ord(
        P.order,
        'Pouvez-vous me confirmer la date de mon prochain rendez-vous ?',
        {
          tr: b('Could you confirm the date of my next appointment?', 'Pouvez-vous me confirmer la date de mon prochain rendez-vous ?'),
          extra: ['hier'],
          explain: b('Inversion « Pouvez-vous » + pronoun « me » + infinitive « confirmer » + object « la date de mon prochain rendez-vous ? ».', 'Question polie avec inversion : Pouvez-vous + me + infinitif + complément ?'),
        },
      ),
      conj(
        'pouvoir',
        b('Present tense (essential polite requests in EO & emails)', 'Présent (demandes polies à l’oral et par courriel)'),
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
          explain: b('Remember: « je peux / vous pouvez » in polite requests like « Pouvez-vous répéter, s’il vous plaît ? ».', 'Formes essentielles pour demander poliment : « Est-ce que je peux… ? », « Pouvez-vous… ? ».'),
        },
      ),
      dict(
        'Le rendez-vous à la préfecture est confirmé jeudi matin à neuf heures.',
        {
          voice: 'f',
          hint: b('Watch acute accents on préfecture and confirmé, plus plural heures.', 'Attention aux accents aigus de préfecture et confirmé, et au -s de heures.'),
        },
      ),
      dlg(
        b('Capstone TEF IRN Section A Call: Neighborhood Sports Registration', 'Appel final TEF IRN Section A : inscription au club sportif municipal'),
        b('Complete this audio-only call with M. Morel at the municipal sports desk from opening greeting to warm closing.', 'Menez cet appel audio complet avec M. Morel au service des sports de la mairie, de l’ouverture polie à la prise de congé.'),
        [['Vous', 'f'], ['M. Morel', 'm']],
        [
          [0, { options: ['Allô, bonjour Monsieur ! Je vous appelle au sujet des cours de natation pour adultes. Vous avez un moment ?', 'Salut Morel, tu prends combien pour nager ?', 'Envoyez-moi la carte de piscine maintenant.'], explain: b('Open politely using « vous » and clearly state why you are calling.', 'Ouvrez poliment au vouvoiement en précisant le motif de votre appel.') }],
          [1, 'Allô, bonjour Madame ! Oui, je vous écoute avec plaisir.', 'Hello Madam! Yes, I am listening gladly.'],
          [0, { options: ['Merci ! Pouvez-vous me dire quels jours ont lieu les séances et quel est le tarif annuel ?', 'Est-ce que la piscine a de l’eau ?', 'Combien coûte une baguette dans le quartier ?'], explain: b('Ask two logical missing details (schedule + annual fee) clearly.', 'Posez deux questions concrètes et utiles sur les jours et le tarif.') }],
          [1, 'Les cours ont lieu le mardi soir à dix-neuf heures, et le tarif est de cent vingt euros pour l’année.', 'Classes take place Tuesday evenings at seven p.m., and the fee is 120 euros for the year.'],
          [0, { options: ['D’accord, c’est noté ! Et quels documents dois-je apporter pour finaliser mon inscription ?', 'Cent vingt euros ! C’est horrible !', 'Quels jours sont les cours déjà ?'], explain: b('React with « D’accord, c’est noté ! » and ask the next missing detail (required documents) without repeating the schedule.', 'Accusez réception puis demandez les pièces à fournir sans répéter l’horaire déjà reçu.') }],
          [1, 'Il suffit d’apporter un certificat médical, une photo et un justificatif de domicile.', 'You just need to bring a medical certificate, a photo, and proof of address.'],
          [0, { options: ['Parfait, merci beaucoup pour votre aide Monsieur ! Passez une excellente journée.', 'Ok salut à mardi !', 'Pourquoi faut-il une photo ?'], explain: b('Confirm politely and close warmly with « merci beaucoup » and « excellente journée ».', 'Concluez chaleureusement avec remerciements et formule de politesse finale.') }],
        ],
        true,
      ),
      say(
        'D’accord, c’est noté ! Merci beaucoup pour ces informations et bonne journée.',
        b('Okay, noted! Thank you very much for this information and have a nice day.', 'D’accord, c’est noté ! Merci beaucoup pour ces informations et bonne journée.'),
        { tip: b('Deliver the whole closing calmly at steady speed without rushing.', 'Prononcez cette phrase finale d’une voix claire et posée sans précipitation.') },
      ),
    ],
    [
      b('All 4 TEF IRN skills count equally since January 2026: A2 across CE, CO, EE, and EO unlocks the multi-year permit.', 'Les 4 épreuves du TEF IRN comptent autant depuis janvier 2026 : le A2 partout valide la carte de séjour pluriannuelle.'),
      b('In CE and CO, answer every item before time expires because there is zero penalty for guessing.', 'En CE et CO, ne laissez aucune case vide grâce à l’absence de point négatif.'),
      b('Keep EO Section A polite with vous and EO Section B warm and reassuring with tu.', 'Distinguez nettement le vouvoiement de Section A du tutoiement amical de Section B.'),
      b('In EE, chain simple past or practical actions cleanly and reserve 3 minutes for accents and auxiliaries.', 'En EE, enchaînez des phrases simples et gardez 3 minutes pour relire accents et auxiliaires.'),
    ],
    [
      ['au lieu de', b('instead of', 'à la place de (indique un changement)')],
      ['un passage souterrain', b('an underground walkway / underpass', 'couloir passant sous les voies en gare')],
      ['un certificat médical', b('a medical fitness certificate', 'papier du médecin autorisant une activité')],
      ['finaliser', b('to finalize / complete', 'terminer officiellement une démarche')],
      ['un badge de sécurité', b('a security pass / badge', 'carte permettant d’entrer sur son lieu de travail')],
    ],
  ),
];

export default lessons;
