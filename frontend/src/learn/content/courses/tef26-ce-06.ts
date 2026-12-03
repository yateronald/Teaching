import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Workplace emails, internal memos, and HR policies make up a major portion of TEF Reading B1 and reflect daily professional life in Montréal, Ottawa, Québec City, and France. Learn to separate purely informational notices from mandatory procedures, catch last-minute deadline shifts, decode subtle exemptions ("sauf dérogation", "à compter du"), and navigate company guidelines under exam timing.',
    'Les courriels professionnels, notes de service et règlements internes occupent une place centrale au TEF Compréhension écrite B1 et reflètent le quotidien des entreprises à Montréal, Ottawa, Québec ou en France. Apprenez à distinguer une simple note d’information d’une consigne obligatoire, repérer un report d’échéance, décoder les exceptions (« sauf dérogation », « à compter du ») et maîtriser les politiques internes en temps limité.',
  ),
  outcomes: [
    b('Identify sender intent (action required vs FYI notice) and audience scope in office emails', 'Distinguer rapidement demande d’action obligatoire, simple information et public visé dans un courriel'),
    b('Catch hidden exceptions, effective dates ("à compter du"), and approval rules in HR memos', 'Repérer exceptions, dates d’entrée en vigueur (« à compter du ») et conditions d’accord en RH'),
    b('Decode expense-claim deadlines, IT security alerts, and workplace safety rules accurately', 'Comprendre délais de notes de frais, alertes informatiques et consignes de sécurité au travail'),
    b('Separate binding policy obligations from optional employee initiatives on B1 exam passages', 'Séparer obligations réglementaires et initiatives facultatives dans des textes B1 chronométrés'),
  ],
};

const DOC_EMAIL_TELECOM: Doc = {
  look: 'email',
  title: b('Objet : Nouvelle procédure de réservation des salles - Montréal', 'Objet : Nouvelle procédure de réservation des salles - Montréal'),
  text: 'De : Direction des opérations <ops@nordik-conseil.ca>\nÀ : Tous les employés du bureau de Montréal\nCc : Direction des ressources humaines\n\nBonjour à toutes et à tous,\n\nÀ compter du lundi 4 mai, la réservation des salles de réunion du 6e étage se fera exclusivement via l’outil interne Agora. Les demandes envoyées par courriel à l’accueil ne seront plus traitées.\n\nAttention : toute réunion de plus de deux heures doit être confirmée au moins 48 heures à l’avance.\n\nCordialement,\nCamille Bouchard',
};

const DOC_MEMO_LYON: Doc = {
  look: 'notice',
  title: b('Note de service n° 2026-14 - Logistique Rhône-Alpes', 'Note de service n° 2026-14 - Logistique Rhône-Alpes'),
  text: 'OBJET : Port du badge et accès au parking souterrain\n\nPour des raisons de sécurité, la barrière du parking souterrain fonctionnera uniquement par lecture de badge à partir du 18 juin.\nLes employés qui viennent habituellement en voiture doivent faire activer leur carte auprès du poste de garde avant le 12 juin, entre 8 h 30 et 16 h.\nLes cyclistes et usagers des transports en commun ne sont pas concernés par cette activation.',
};

const DOC_RH_TELETRAVAIL: Doc = {
  look: 'email',
  title: b('Objet : Ajustement de la politique de télétravail (Bureau d’Ottawa)', 'Objet : Ajustement de la politique de télétravail (Bureau d’Ottawa)'),
  text: 'De : Ressources humaines <rh@atelier-outaouais.ca>\nÀ : Ensemble du personnel permanent\n\nChers collègues,\n\nComme annoncé lors de l’assemblée de mars, la présence au bureau est désormais fixée à trois jours par semaine (mardi, mercredi et jeudi obligatoires pour les équipes projets). Toutefois, les employés embauchés depuis moins de trois mois doivent travailler sur place à temps plein durant leur période d’essai, sauf dérogation écrite du directeur de service.\n\nLes demandes de dérogation doivent être déposées avant le 25 mai.',
};

const DOC_CONGES_BORDEAUX: Doc = {
  look: 'notice',
  title: b('Règlement interne - Report des congés annuels', 'Règlement interne - Report des congés annuels'),
  text: 'EXERCICE 2025-2026\nLes jours de congé acquis au titre de l’année en cours doivent être posés au plus tard le 31 mai.\nPar dérogation, un maximum de cinq jours non pris peut être reporté jusqu’au 30 septembre sur validation préalable du responsable hiérarchique.\nPassé cette date, les jours restants non utilisés seront définitivement perdus et ne donneront lieu à aucune indemnité financière.',
};

const DOC_NOTE_FRAIS: Doc = {
  look: 'email',
  title: b('Objet : Rappel - Notes de frais du trimestre', 'Objet : Rappel - Notes de frais du trimestre'),
  text: 'De : Service comptabilité <compta@vallee-tech.fr>\nÀ : Équipes commerciales\n\nBonjour,\nPour garantir le remboursement sur la paie de juin, veuillez saisir vos justificatifs de déplacement du mois de mai sur le portail Fidélis au plus tard le 5 juin à 17 h.\nLes reçus illisibles ou transmis sans numéro de dossier client seront mis en attente jusqu’au mois suivant. Les frais de repas dépassant 28 € ne sont remboursés que sur présentation de la facture détaillée.',
};

const DOC_ALERTE_IT: Doc = {
  look: 'notice',
  title: b('AVIS URGENT - Service informatique (Québec)', 'AVIS URGENT - Service informatique (Québec)'),
  text: 'CAMPAGNE DE COURRIELS FRAUDULEUX EN COURS\nPlusieurs employés ont reçu ce matin un message imitant notre service technique et réclamant la réinitialisation immédiate de leur mot de passe.\nNe cliquez sur aucun lien et ne saisissez jamais vos identifiants sur une page externe. Le service informatique ne demande jamais de mot de passe par courriel.\nSi vous avez déjà cliqué sur le lien suspect, appelez immédiatement le poste 4400 et éteignez votre ordinateur.',
};

const DOC_SECURITE_ENTREPOT: Doc = {
  look: 'notice',
  title: b('Consignes d’accès - Zone de chargement (Laval)', 'Consignes d’accès - Zone de chargement (Laval)'),
  text: 'RÈGLEMENT PERMANENT\n1. Le port des chaussures de sécurité et du gilet haute visibilité est obligatoire dès l’entrée dans le quai B, y compris pour le personnel administratif en visite.\n2. La vitesse des chariots élévateurs est limitée à 10 km/h.\n3. L’accès aux visiteurs externes est strictement interdit sans accompagnateur habilité.',
};

const DOC_FORMATION_INTERNE: Doc = {
  look: 'email',
  title: b('Objet : Inscriptions ouvertes - Ateliers d’automne', 'Objet : Inscriptions ouvertes - Ateliers d’automne'),
  text: 'De : Développement professionnel <formation@cap-saint-laurent.ca>\n\nBonjour,\nLe catalogue des formations internes (gestion du stress, Excel avancé, rédaction administrative) est en ligne.\nLa participation est volontaire, sauf pour le module « Cybersécurité 2026 » qui demeure obligatoire pour tout le personnel avant le 15 novembre.\nEn raison des places limitées (16 personnes par groupe), les inscriptions seront validées par ordre d’arrivée après accord de votre gestionnaire.',
};

const DOC_CHANGEMENT_HORAIRE: Doc = {
  look: 'notice',
  title: b('Note aux équipes - Maintenance électrique du samedi', 'Note aux équipes - Maintenance électrique du samedi'),
  text: 'INTERVENTION PLANIFIÉE\nEn raison de travaux sur le réseau électrique, les locaux de la rue Sainte-Catherine seront fermés toute la journée du samedi 13 juin.\nL’accès par badge sera désactivé dès le vendredi 12 juin à 20 h et rétabli le lundi 15 juin à 6 h 30.\nLe serveur de fichiers restera accessible à distance durant toute la fin de semaine, sauf brève coupure dimanche entre 7 h et 8 h.',
};

const C = 'tef26-ce-06';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-06-l1-workplace-emails-memos', 'tef26-ce-06-l1-courriels-et-notes-internes'],
    b('Workplace emails & internal memos', 'Courriels professionnels et notes de service'),
    b('Identify sender purpose, effective dates, and who is actually affected by company announcements.', 'Repérer l’objectif de l’expéditeur, la date d’entrée en vigueur et les employés réellement concernés.'),
    [
      b('Scan header fields (De, À, Cc, Objet) to see who must act vs who is only copied', 'Analyser De, À, Cc et Objet pour identifier les personnes concernées'),
      b('Distinguish the date an announcement is sent from when the rule takes effect ("à compter du")', 'Distinguer date d’envoi et date d’application (« à compter du / à partir du »)'),
      b('Spot exclusions inside general company memos ("ne sont pas concernés")', 'Repérer les exclusions ciblées dans une note générale'),
    ],
    12,
    [
      exam(
        b('Workplace documents in TEF Reading B1', 'Les écrits professionnels au TEF Compréhension écrite B1'),
        b(
          'At **B1 level**, TEF Reading moves beyond simple signs into **office emails**, **notes de service** (internal memos), and **company policies**. Questions rarely test single words: they test **who must follow the rule**, **which old channel is discontinued**, and **when the new rule begins** (`à compter du`, `à partir du`, `désormais`).',
          'Au niveau **B1**, le TEF CE passe des affiches simples aux **courriels d’entreprise**, **notes de service** et **règlements internes**. Les questions portent sur **qui doit agir**, **quel ancien canal disparaît** et **à quelle date précise s’applique la règle** (`à compter du`, `à partir du`, `désormais`).',
        ),
      ),
      card(
        b('Three fast filters on any workplace email', 'Trois réflexes sur tout courriel interne'),
        b(
          'Before reading the polite opening, scan these three anchors:',
          'Avant même la formule de politesse, vérifiez ces trois repères :',
        ),
        {
          ex: [
            ['À : Tous les employés du bureau de Montréal', b('Scope: applies ONLY to Montreal staff, not other offices.', 'Champ d’application : concerne uniquement Montréal.')],
            ['À compter du lundi 4 mai, exclusivement via Agora', b('Effective date + mandatory single channel.', 'Date d’entrée en vigueur + canal unique obligatoire.')],
            ['Les demandes par courriel ne seront plus traitées.', b('Old method abolished: trap if an option suggests emailing.', 'Ancienne méthode supprimée : piège fréquent dans les QCM.')],
          ],
        },
      ),
      flash(
        b('Essential workplace memo vocabulary', 'Vocabulaire clé des notes de service'),
        [
          ['une note de service', b('an internal company memo', 'communication officielle diffusée au personnel')],
          ['à compter du', b('effective from / starting on', 'à partir de cette date précise')],
          ['désormais', b('from now on / henceforth', 'dorénavant, selon la nouvelle règle')],
          ['exclusivement via', b('exclusively through / via', 'uniquement par cet outil, aucun autre')],
          ['en copie (Cc)', b('copied for information only', 'destinataire informé sans action directe attendue')],
          ['le poste de garde', b('security desk / gatehouse', 'accueil sécurité à l’entrée d’un site')],
        ],
      ),
      doc(
        DOC_EMAIL_TELECOM,
        b('What changes on May 4 for Montreal employees booking a 3-hour meeting room?', 'Qu’est-ce qui change dès le 4 mai pour réserver une salle de 3 heures à Montréal ?'),
        [
          b('They must book exclusively on Agora and confirm at least 48 hours ahead.', 'Ils doivent réserver uniquement sur Agora et confirmer au moins 48 heures à l’avance.'),
          b('They should email the reception desk 48 hours in advance.', 'Ils doivent envoyer un courriel à l’accueil 48 heures avant.'),
          b('Human Resources must approve every meeting under two hours.', 'Les ressources humaines doivent valider toute réunion de moins de deux heures.'),
          b('Bookings are no longer allowed on the 6th floor.', 'Les réservations au 6e étage sont supprimées.'),
        ],
        {
          explain: b('From May 4, email requests to reception are no longer processed; Agora is mandatory, and meetings over 2 hours require 48h advance confirmation.', 'Dès le 4 mai, l’accueil ne traite plus les demandes par courriel ; Agora devient exclusif et toute réunion de plus de 2 h exige 48 h d’avance.'),
        },
      ),
      doc(
        DOC_MEMO_LYON,
        b('Who needs to visit the security desk before June 12, and why?', 'Qui doit passer au poste de garde avant le 12 juin, et pour quelle raison ?'),
        [
          b('Employees who usually drive to work, to activate their badge for the underground garage.', 'Les employés qui viennent habituellement en voiture, pour activer leur badge de parking.'),
          b('All cyclists and transit users, to collect a new access card.', 'Tous les cyclistes et usagers des transports, pour retirer une nouvelle carte.'),
          b('Every employee in the company, after June 18.', 'Tous les salariés sans exception, après le 18 juin.'),
          b('Only visitors arriving after 4 p.m.', 'Uniquement les visiteurs arrivant après 16 h.'),
        ],
        {
          explain: b('Only car commuters must have their card activated before June 12 (8:30-16:00). Cyclists and transit riders are explicitly excluded.', 'Seuls les automobilistes doivent faire activer leur badge avant le 12 juin ; cyclistes et usagers des transports ne sont pas concernés.'),
        },
      ),
      sort(
        b('Sort each detail into Mandatory new rule or No longer valid / Not affected.', 'Classez : Nouvelle règle obligatoire ou Supprimé / Non concerné.'),
        [b('Mandatory new rule', 'Nouvelle règle obligatoire'), b('No longer valid / Not affected', 'Supprimé / Non concerné')],
        [
          ['Réserver la salle sur l’outil Agora', 0],
          ['Écrire à l’accueil pour réserver une salle', 1],
          ['Confirmer 48 h avant pour une réunion de 3 h', 0],
          ['Activer un badge parking en venant à vélo', 1],
          ['Présenter son badge dès le 18 juin au parking', 0],
          ['Passer au poste de garde après 17 h', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['à compter du 4 mai', b('starting May 4', 'dès le 4 mai inclus')],
          ['exclusivement', b('only / solely', 'uniquement, sans autre choix')],
          ['ne seront plus traitées', b('will no longer be processed', 'ne seront plus acceptées')],
          ['ne sont pas concernés', b('are not affected', 'n’ont pas à suivre cette mesure')],
          ['auprès du poste de garde', b('at the security desk', 'au bureau de surveillance à l’entrée')],
        ],
      ),
      gap(
        P.completeText,
        'À ___ du mois prochain, les réservations se feront ___ en ligne. Les anciennes demandes par papier ne seront ___ acceptées.',
        [['compter'], ['exclusivement'], ['plus']],
        {
          choices: [
            ['compter', 'présenter', 'confirmer'],
            ['exclusivement', 'habituellement', 'cordialement'],
            ['plus', 'pas', 'déjà'],
          ],
          explain: b('À compter du (effective from), exclusivement (exclusively), ne seront plus (will no longer be).', '« À compter du », « exclusivement en ligne » et « ne seront plus acceptées ».'),
        },
      ),
      ord(
        P.order,
        'Les anciennes demandes par courriel ne seront plus acceptées.',
        {
          tr: b('Old email requests will no longer be accepted.', 'Les anciennes demandes par courriel ne seront plus acceptées.'),
          extra: ['toujours'],
          explain: b('Subject (Les anciennes demandes par courriel) + ne seront plus + past participle (acceptées).', 'Négation « ne … plus » encadrant l’auxiliaire « seront » au futur passif.'),
        },
      ),
      mc(
        P.read,
        [
          b('It is kept informed of the new policy without having to book rooms.', 'Elle est informée de la procédure sans devoir réserver de salle.'),
          b('It must approve every single room reservation.', 'Elle doit approuver chaque réservation de salle.'),
          b('It sent the memo from the reception desk.', 'C’est elle qui gère les demandes envoyées à l’accueil.'),
          b('It manages the underground garage in Lyon.', 'Elle gère le parking souterrain de Lyon.'),
        ],
        {
          fr: 'Dans DOC_EMAIL_TELECOM, quel est le rôle de la « Direction des ressources humaines » placée en Cc ?',
          explain: b('"Cc" (copie conforme) signals recipients informed for reference rather than the primary target taking action.', 'Être en Cc signifie recevoir l’information à titre de suivi, sans être l’auteur ni le public opérationnel.'),
        },
      ),
      conj(
        'traiter',
        b('Present tense (processing requests or files)', 'Présent (traiter une demande interne)'),
        [
          ['je', 'traite'],
          ['tu', 'traites'],
          ['il / elle', 'traite'],
          ['nous', 'traitons'],
          ['vous', 'traitez'],
          ['ils / elles', 'traitent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: nous traitons les demandes par ordre d’arrivée.', 'Verbe régulier du 1er groupe : je traite, nous traitons, ils traitent.'),
        },
      ),
    ],
    [
      b('Check "À :" and "Cc :" in emails: Cc recipients are copied for information, not necessarily the ones taking action.', 'Regardez « À : » et « Cc : » : les destinataires en Cc sont informés, pas forcément chargés d’agir.'),
      b('Spot the switch phrase ("ne seront plus traitées"): TEF distractors love offering the abolished method.', 'Repérez les formules de suppression (« ne seront plus traitées ») : les pièges reprennent souvent l’ancien usage.'),
      b('"À compter du" gives the start date of the rule, whereas "avant le" sets a preparatory deadline.', '« À compter du » fixe l’entrée en vigueur, tandis que « avant le » fixe une démarche préalable.'),
      b('Always check the final sentence for exclusions ("ne sont pas concernés").', 'Vérifiez la dernière phrase pour repérer les salariés exemptés (« ne sont pas concernés »).'),
    ],
    [
      ['une note de service', b('an internal memo', 'note officielle adressée au personnel')],
      ['à compter du', b('starting / effective from', 'à partir de cette date')],
      ['exclusivement', b('exclusively / only', 'sans autre possibilité')],
      ['être concerné par', b('to be affected by', 'être visé par une mesure')],
      ['un poste de garde', b('a security desk / booth', 'accueil contrôlant les accès d’un bâtiment')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-06-l2-policy-exceptions-hr-traps', 'tef26-ce-06-l2-exceptions-et-pieges-rh'],
    b('Policy exceptions & HR memo traps', 'Exceptions et pièges des notes RH'),
    b('Decode conditional exceptions ("sauf dérogation", "sur validation"), probationary rules, and leave-carryover cutoffs.', 'Maîtriser les clauses d’exception (« sauf dérogation », « sur validation »), règles de période d’essai et reports de congés.'),
    [
      b('Catch restriction words that overturn a general rule ("Toutefois", "sauf dérogation écrite")', 'Repérer les restrictions qui limitent la règle générale (« Toutefois », « sauf dérogation »)'),
      b('Understand leave carryover limits and expiration vs cash payout rules', 'Distinguer report autorisé sur validation et perte définitive sans indemnité'),
      b('Recognize approval chains ("validation préalable du responsable hiérarchique")', 'Identifier la nécessité d’un accord préalable du supérieur'),
    ],
    12,
    [
      trap(
        b('The "Headline rule vs Hidden exception" trap', 'Le piège de la règle générale contre l’exception'),
        b(
          'In TEF B1 workplace readings, the first sentence gives the general norm (*3 days of remote work*), and the second sentence adds a **silent exception** introduced by **Toutefois**, **Par dérogation**, or **Sauf** (*new hires under 3 months must work on site full-time*). Never pick the general answer without checking whether the person in the question falls under the exception!',
          'Au TEF B1, la première phrase pose la règle générale (*3 jours en présentiel*), puis la suivante ajoute une **exception** après **Toutefois**, **Par dérogation** ou **Sauf** (*les nouveaux embauchés de moins de 3 mois travaillent sur place à temps plein*). Vérifiez toujours si le salarié de la question entre dans l’exception !',
        ),
      ),
      tip(
        b('Four high-value HR policy markers', 'Quatre marqueurs précieux en politique RH'),
        b(
          '• **Sauf dérogation écrite** = forbidden unless written exemption is granted.\n• **Validation préalable** = approval must come *before* you act.\n• **À défaut / Passé cette date** = strict cutoff after which rights expire.\n• **Ne donneront lieu à aucune indemnité** = no cash payout for unused leave.',
          '• **Sauf dérogation écrite** = interdit sans autorisation écrite spéciale.\n• **Validation préalable** = accord à obtenir *avant* de prendre l’initiative.\n• **Passé cette date** = échéance stricte après laquelle le droit disparaît.\n• **Aucune indemnité financière** = pas de paiement compensatoire des jours perdus.',
        ),
      ),
      flash(
        b('HR & policy exception vocabulary', 'Vocabulaire des politiques RH et dérogations'),
        [
          ['une dérogation', b('an exemption / special exception', 'autorisation exceptionnelle sortant de la règle')],
          ['une période d’essai', b('probationary employment period', 'phase initiale d’évaluation d’un nouveau salarié')],
          ['un report de congés', b('carrying over unused vacation days', 'déplacement de jours de congé sur l’exercice suivant')],
          ['une validation préalable', b('prior approval', 'accord donné avant la mise en œuvre')],
          ['le responsable hiérarchique', b('line manager / direct supervisor', 'supérieur direct d’un employé')],
          ['une indemnité', b('financial compensation / payout', 'somme versée en compensation')],
        ],
      ),
      doc(
        DOC_RH_TELETRAVAIL,
        b('Julie joined the Ottawa office six weeks ago. How can she work remotely on Mondays and Fridays?', 'Julie a rejoint le bureau d’Ottawa il y a six semaines. Comment peut-elle télétravailler lundi et vendredi ?'),
        [
          b('Only if her department director grants a written exemption requested before May 25.', 'Uniquement si son directeur de service lui accorde une dérogation écrite demandée avant le 25 mai.'),
          b('Automatically, since every employee gets two remote days per week.', 'Automatiquement, car tout employé dispose de deux jours de télétravail.'),
          b('She cannot apply for any exemption during her first year.', 'Elle n’a le droit de demander aucune dérogation durant la première année.'),
          b('Simply by emailing the reception desk on Tuesday morning.', 'En envoyant un simple courriel à l’accueil le mardi matin.'),
        ],
        {
          explain: b('Hired under 3 months ago (6 weeks), Julie is in probation and must work on site full time UNLESS she gets written exemption from her department director (applied before May 25).', 'Embauchée depuis moins de 3 mois, Julie est en période d’essai et doit venir à temps plein, sauf dérogation écrite du directeur demandée avant le 25 mai.'),
        },
      ),
      doc(
        DOC_CONGES_BORDEAUX,
        b('By May 31, Marc still has 7 unused vacation days. What happens if his manager approves a carryover?', 'Au 31 mai, Marc a encore 7 jours de congé non pris. Que se passe-t-il si son responsable approuve un report ?'),
        [
          b('At most 5 days can move until September 30; the other 2 days are lost with no payout.', 'Au maximum 5 jours peuvent être reportés jusqu’au 30 septembre ; les 2 autres sont perdus sans indemnité.'),
          b('All 7 days will be paid out in cash on his June paycheque.', 'Les 7 jours lui seront payés en indemnité sur la paie de juin.'),
          b('All 7 days carry over automatically until December 31.', 'Les 7 jours sont automatiquement reportés jusqu’au 31 décembre.'),
          b('He can take all 7 days in October without asking anyone.', 'Il pourra poser les 7 jours en octobre sans accord préalable.'),
        ],
        {
          explain: b('Maximum 5 days may be carried over to Sept 30 with manager approval; remaining unused days are permanently lost with zero financial compensation.', 'Un maximum de 5 jours est reportable jusqu’au 30 septembre sur accord ; le surplus non utilisé est perdu sans indemnité.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('You must obtain your manager’s agreement before taking the carried-over days.', 'Vous devez obtenir l’accord de votre supérieur avant de poser les jours reportés.'),
          b('Your manager can cancel your leave after you return from vacation.', 'Votre supérieur peut annuler vos congés après votre retour.'),
          b('Carrying over days requires no manager involvement.', 'Le report de congés ne demande aucune signature du chef.'),
          b('Only the accounting team approves vacation schedules.', 'Seule la comptabilité valide le calendrier des vacances.'),
        ],
        {
          fr: 'Dans DOC_CONGES_BORDEAUX, que signifie « sur validation préalable du responsable hiérarchique » ?',
          explain: b('"Préalable" means beforehand; "responsable hiérarchique" is your direct supervisor/line manager.', '« Préalable » indique une démarche obligatoire avant l’action auprès du supérieur direct.'),
        },
      ),
      gap(
        P.completeText,
        'Pendant la période d’___ , la présence sur place est obligatoire, ___ dérogation écrite. Tout report exige la ___ préalable du chef de service.',
        [['essai'], ['sauf'], ['validation']],
        {
          choices: [
            ['essai', 'indemnité', 'assemblée'],
            ['sauf', 'malgré', 'envers'],
            ['validation', 'démission', 'comptabilité'],
          ],
          explain: b('Période d’essai (probation), sauf dérogation (barring exemption), validation préalable (prior approval).', 'Période d’essai, sauf dérogation écrite, validation préalable.'),
        },
      ),
      sort(
        b('Sort each phrase into Allows an exception / carryover or Blocks rights / imposes condition.', 'Classez : Autorise une exception ou Limite / supprime un droit.'),
        [b('Allows an exception / carryover', 'Autorise une exception'), b('Blocks rights / imposes condition', 'Limite / supprime un droit')],
        [
          ['Par dérogation, cinq jours peuvent être reportés', 0],
          ['Aucune indemnité financière ne sera versée', 1],
          ['Sauf autorisation écrite du directeur', 0],
          ['Passé le 30 septembre, les jours sont perdus', 1],
          ['Présence obligatoire mardi, mercredi et jeudi', 1],
          ['Sur accord préalable du responsable', 0],
        ],
      ),
      ord(
        P.order,
        'Les jours non utilisés après cette date seront définitivement perdus.',
        {
          tr: b('Days unused after that date will be permanently lost.', 'Les jours non utilisés après cette date seront définitivement perdus.'),
          extra: ['toujours'],
          explain: b('Subject (Les jours non utilisés après cette date) + future passive (seront définitivement perdus).', 'Adverbe « définitivement » placé entre l’auxiliaire « seront » et le participe passé « perdus ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['au plus tard le 31 mai', b('by May 31 at the latest', 'date limite absolue : le 31 mai')],
          ['passé cette date', b('after this deadline', 'une fois cette échéance dépassée')],
          ['période d’essai', b('probation period', 'début du contrat permettant d’évaluer le poste')],
          ['validation préalable', b('prior approval', 'accord donné en amont')],
          ['sur place à temps plein', b('on site full time', 'en présentiel tous les jours travaillés')],
        ],
      ),
      dict(
        'Aucun report de congés n’est possible sans validation préalable du responsable.',
        {
          voice: 'f',
          hint: b('Notice "congés" (plural) and "préalable" (beforehand).', 'Attention à « congés » au pluriel et à « préalable ».'),
        },
      ),
    ],
    [
      b('Read past the first sentence: "Toutefois" and "Par dérogation" often introduce the specific rule tested in the question.', 'Ne vous arrêtez pas à la première phrase : « Toutefois » et « Par dérogation » introduisent souvent le cas précis testé.'),
      b('Track numeric caps carefully (e.g. max 5 days carried over out of 7, mandatory presence 3 days per week).', 'Vérifiez les plafonds chiffrés (ex. maximum 5 jours reportables, 3 jours obligatoires).'),
      b('"Ne donneront lieu à aucune indemnité" rules out any cash payout trap in HR leave questions.', '« Aucune indemnité » exclut tout remboursement en argent des jours expirés.'),
      b('Check tenure conditions ("embauchés depuis moins de trois mois") to see if a worker falls under probation rules.', 'Repérez les conditions d’ancienneté (« moins de trois mois ») qui déclenchent la période d’essai.'),
    ],
    [
      ['une dérogation', b('an exemption / waiver', 'exception accordée par la direction')],
      ['la période d’essai', b('probationary period', 'période initiale d’un contrat de travail')],
      ['un report', b('a carryover / postponement', 'décalage d’une échéance ou de jours de congé')],
      ['préalable', b('prior / beforehand', 'qui doit intervenir avant la décision')],
      ['une indemnité', b('compensation payout', 'versement financier compensant un préjudice ou droit')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-06-l3-expenses-it-safety-roleplay', 'tef26-ce-06-l3-frais-securite-et-mise-en-situation'],
    b('Expense claims, IT alerts & safety rules', 'Notes de frais, alertes IT et sécurité'),
    b('Navigate accounting rules, phishing warnings, and site-access notices under 45-second exam clocks.', 'Analyser notes de frais, alertes de hameçonnage et règles d’accès en temps chronométré.'),
    [
      b('Spot missing-attachment delays and itemized receipt thresholds in accounting emails', 'Repérer les motifs de retard de remboursement et seuils de facture détaillée en comptabilité'),
      b('Identify urgent defensive steps in IT phishing warnings vs normal password resets', 'Distinguer consignes urgentes anti-hameçonnage et procédures informatiques normales'),
      b('Apply universal PPE and visitor-escort rules on industrial site notices', 'Vérifier les règles d’équipement obligatoire et d’accompagnement sur site'),
    ],
    13,
    [
      exam(
        b('Timed workplace reading clinic: 45 seconds per notice', 'Lecture chronométrée : 45 secondes par document'),
        b(
          'In TEF Reading B1, accounting emails, IT security warnings, and warehouse rules pack **conditional consequences** into short paragraphs (*if missing client code -> delayed one month; if above 28 € -> itemized bill required; if already clicked -> call ext. 4400 AND shut down PC*). Watch every **si…** and **dès…** clause!',
          'En CE B1, courriels comptables, alertes informatiques et consignes de sécurité enchaînent des **conditions précises** (*sans numéro client -> report d’un mois ; au-delà de 28 € -> facture détaillée ; si vous avez déjà cliqué -> appeler le 4400 ET éteindre le poste*). Surveillez chaque **si…** et **dès…** !',
        ),
      ),
      doc(
        DOC_NOTE_FRAIS,
        b('A sales rep submits a readable 32 € dinner receipt from May on June 3, including the client file number. What happens?', 'Un commercial dépose le 3 juin un reçu lisible de 32 € du mois de mai avec le numéro de dossier client. Que se passe-t-il ?'),
        [
          b('It is reimbursed on the June pay only if he attached an itemized bill rather than just a simple receipt.', 'Il est remboursé sur la paie de juin uniquement s’il joint une facture détaillée.'),
          b('It is automatically rejected because 32 € is never reimbursed.', 'Il est refusé définitivement car 32 € ne sont jamais remboursés.'),
          b('It is delayed until July because June 3 is past the deadline.', 'Il est reporté à juillet parce que le 3 juin dépasse la date limite.'),
          b('He must send the receipt by registered mail to Fidélis.', 'Il doit envoyer le reçu par lettre recommandée à Fidélis.'),
        ],
        {
          timer: 45,
          explain: b('Submitted before June 5 at 17:00 with client number, it meets the deadline, BUT meals over 28 € ("dépassant 28 €") require an itemized bill ("facture détaillée").', 'Le délai du 5 juin est respecté et le numéro client est présent, mais tout repas dépassant 28 € exige la facture détaillée.'),
        },
      ),
      doc(
        DOC_ALERTE_IT,
        b('An employee clicked the suspicious email link ten minutes ago before seeing this notice. What must he do right away?', 'Un employé a cliqué sur le lien suspect il y a dix minutes avant de lire cet avis. Que doit-il faire tout de suite ?'),
        [
          b('Call extension 4400 immediately and turn off his computer.', 'Appeler immédiatement le poste 4400 et éteindre son ordinateur.'),
          b('Reply to the email to ask if it really came from IT.', 'Répondre au courriel pour vérifier s’il vient bien du service technique.'),
          b('Change his password directly through the external link.', 'Modifier son mot de passe directement via le lien externe.'),
          b('Wait until tomorrow morning if his computer still works.', 'Attendre demain matin si l’ordinateur fonctionne encore.'),
        ],
        {
          timer: 45,
          explain: b('The final sentence handles employees who ALREADY clicked ("Si vous avez déjà cliqué"): call 4400 immediately and shut down the PC.', 'La dernière phrase précise la conduite si le clic a déjà eu lieu : appeler le 4400 sans attendre et éteindre le poste.'),
        },
      ),
      doc(
        DOC_SECURITE_ENTREPOT,
        b('An HR coordinator visits dock B for five minutes without entering the forklift lane. What must she wear?', 'Une chargée RH passe cinq minutes sur le quai B sans s’approcher des chariots. Que doit-elle porter ?'),
        [
          b('Safety shoes and a high-visibility vest, mandatory even for visiting office staff.', 'Chaussures de sécurité et gilet haute visibilité, obligatoires même pour les administratifs.'),
          b('Nothing special, because administrative employees are exempt for short visits.', 'Rien de spécial, le personnel de bureau étant dispensé pour une brève visite.'),
          b('Only a high-visibility vest, since she is not an external visitor.', 'Seulement le gilet haute visibilité, puisqu’elle travaille dans l’entreprise.'),
          b('Safety shoes only if the forklifts exceed 10 km/h.', 'Les chaussures uniquement si les chariots dépassent 10 km/h.'),
        ],
        {
          timer: 45,
          explain: b('Rule 1 applies from the entrance of dock B ("dès l’entrée dans le quai B"), explicitly including visiting office staff ("y compris pour le personnel administratif").', 'La règle 1 s’applique dès l’entrée du quai B, « y compris pour le personnel administratif en visite ».'),
        },
      ),
      dlg(
        b('Quick check with Accounting', 'Point rapide avec la comptabilité'),
        b('You call accounting after reading DOC_NOTE_FRAIS to make sure your May travel expenses will be reimbursed in June.', 'Vous appelez la comptabilité pour vérifier votre dossier de notes de frais de mai.'),
        [['Salarié', 'm'], ['Comptable', 'f']],
        [
          [0, 'Bonjour, j’ai saisi mes frais de mai sur Fidélis ce matin avec le numéro de dossier client.', 'Hello, I entered my May expenses on Fidélis this morning with the client file number.'],
          [1, 'Parfait, vous êtes bien avant le 5 juin. Avez-vous des factures de restaurant de plus de vingt-huit euros ?', 'Great, you are well before June 5. Do you have any restaurant bills over 28 euros?'],
          [0, {
            options: [
              'Oui, un dîner à trente-quatre euros, et j’ai joint la facture détaillée comme demandé.',
              'Oui, à trente-quatre euros, mais j’ai juste mis le ticket de carte illisible.',
              'Non, j’enverrai tout cela le 12 juin après mon prochain voyage.',
            ],
            explain: b('To be paid in June, claims over 28 € need the itemized bill ("facture détaillée") uploaded before June 5 at 5 p.m.', 'Pour être payé en juin, tout frais de repas au-dessus de 28 € exige une facture détaillée déposée avant le 5 juin.'),
          }],
          [1, 'Impeccable ! Tout sera versé sur votre paie de juin sans décalage.', 'Perfect! Everything will be paid on your June paycheque without delay.'],
        ],
      ),
      dict(
        'Les reçus illisibles seront mis en attente jusqu’au mois suivant.',
        {
          voice: 'f2',
          hint: b('Watch "illisibles" (two l’s, plural) and "suivant".', 'Attention à « illisibles » (deux l) et à « seront mis ».'),
        },
      ),
      gap(
        P.completeText,
        'Ne saisissez jamais vos ___ sur un site externe. Sur le quai B, le gilet est obligatoire dès l’entrée, y ___ pour les équipes de bureau.',
        [['identifiants'], ['compris']],
        {
          choices: [
            ['identifiants', 'justificatifs', 'chariots'],
            ['compris', 'exclu', 'attendu'],
          ],
          explain: b('Identifiants (login credentials), y compris (including).', 'Vos identifiants de connexion ; y compris pour le personnel de bureau.'),
        },
      ),
      sort(
        b('Sort each detail into Delays / Blocks reimbursement or Required for safety / compliance.', 'Classez : Retarde / Bloque le dossier ou Obligatoire pour conformité.'),
        [b('Delays / Blocks reimbursement', 'Retarde / Bloque le dossier'), b('Required for safety / compliance', 'Obligatoire pour conformité')],
        [
          ['Reçu illisible ou flou', 0],
          ['Numéro de dossier client saisi', 1],
          ['Facture non détaillée pour 35 € de repas', 0],
          ['Gilet haute visibilité dès l’entrée du quai', 1],
          ['Saisie après le 5 juin à 17 h', 0],
          ['Accompagnateur habilité pour un visiteur', 1],
        ],
      ),
      ord(
        P.order,
        'Le service technique ne réclame jamais vos identifiants par courriel.',
        {
          tr: b('IT support never asks for your login credentials by email.', 'Le service technique ne réclame jamais vos identifiants par courriel.'),
          extra: ['toujours'],
          explain: b('Subject (Le service technique) + ne réclame jamais + direct object + channel (par courriel).', 'Négation « ne … jamais » encadrant le verbe « réclame ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['une note de frais', b('an expense claim / report', 'demande de remboursement de frais professionnels')],
          ['un courriel frauduleux', b('a phishing / scam email', 'message trompeur imitant un service officiel')],
          ['y compris', b('including', 'inclus dans la règle')],
          ['mis en attente', b('put on hold / deferred', 'bloqué temporairement en attendant correction')],
          ['un accompagnateur habilité', b('an authorized escort', 'employé qualifié autorisé à guider un visiteur')],
        ],
      ),
      say(
        'Si vous avez déjà cliqué sur le lien suspect, appelez immédiatement le poste quatre mille quatre cents.',
        b('If you already clicked the suspicious link, call extension 4400 right away.', 'Si vous avez déjà cliqué sur le lien suspect, appelez immédiatement le poste quatre mille quatre cents.'),
        { tip: b('Keep clear pacing across the si-clause pause before the imperative "appelez".', 'Marquez une courte pause après « lien suspect » avant l’impératif « appelez ».') },
      ),
    ],
    [
      b('Look for "y compris" (including): it cancels any assumed exemption for office staff or short visits.', 'Repérez « y compris » : cette formule supprime toute exemption supposée pour les employés de bureau.'),
      b('In expense memos, check BOTH the date cutoff AND formatting requirements (legible scan, client code, itemized bill above threshold).', 'Pour les notes de frais, vérifiez à la fois l’échéance et le format exigé (lisibilité, code client, facture détaillée).'),
      b('IT alerts often split instructions: preventive rule for everyone vs emergency steps "si vous avez déjà cliqué".', 'Une alerte IT distingue la prévention pour tous et l’urgence « si vous avez déjà cliqué ».'),
      b('"Mis en attente jusqu’au mois suivant" means delayed payout, not permanent rejection.', '« Mis en attente jusqu’au mois suivant » indique un simple report de paiement, pas un refus définitif.'),
    ],
    [
      ['une note de frais', b('an expense report', 'état des dépenses engagées pour le travail')],
      ['une facture détaillée', b('an itemized receipt/invoice', 'facture précisant chaque article ou plat')],
      ['les identifiants (m.)', b('login credentials', 'nom d’utilisateur et mot de passe')],
      ['y compris', b('including', 'en incluant aussi ce groupe')],
      ['habilité', b('authorized / certified', 'légalement ou officiellement autorisé')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-06-l4-training-maintenance-nuance', 'tef26-ce-06-l4-formations-maintenance-et-nuances'],
    b('Training quotas, maintenance & subtle wording', 'Formations, coupures et nuances B1'),
    b('Distinguish voluntary workshops from mandatory compliance modules, read access-cut windows, and catch "sauf brève coupure" exceptions.', 'Distinguer ateliers volontaires et modules obligatoires, lire les fenêtres de coupure d’accès et repérer « sauf brève coupure ».'),
    [
      b('Separate optional skill workshops from the one mandatory compliance module in HR emails', 'Séparer les ateliers facultatifs du module obligatoire dans un courriel de formation'),
      b('Read multi-day building closures carefully ("désactivé dès vendredi 20 h" vs "rétabli lundi 6 h 30")', 'Lire exactement début et fin d’une fermeture technique (« dès vendredi 20 h » à « lundi 6 h 30 »)'),
      b('Avoid absolute distractors ("entièrement coupé tout le week-end") when a brief interruption is stated', 'Rejeter les options absolues lorsqu’une coupure partielle est précisée'),
    ],
    13,
    [
      tip(
        b('Watch the "Voluntary except one" and "Open except 1 hour" pattern', 'Le schéma « Facultatif sauf un » et « Ouvert sauf une heure »'),
        b(
          'TEF B1 workplace emails love asymmetric rules:\n• *La participation est volontaire, **sauf** pour le module Cybersécurité qui demeure **obligatoire**.*\n• *Le serveur restera accessible tout le week-end, **sauf** brève coupure dimanche de 7 h à 8 h.*\nDistractors flip these into *"all workshops are mandatory"* or *"the server is down all weekend"*!',
          'Les courriels B1 adorent les règles mixtes :\n• *Participation volontaire, **sauf** le module Cybersécurité qui reste **obligatoire**.*\n• *Serveur accessible tout le week-end, **sauf** brève coupure dimanche entre 7 h et 8 h.*\nLes pièges transforment cela en *« toutes les formations sont obligatoires »* ou *« serveur coupé tout le week-end »* !',
        ),
      ),
      flash(
        b('Training & building-notice vocabulary', 'Vocabulaire formations et maintenance'),
        [
          ['par ordre d’arrivée', b('first come, first served', 'selon le moment d’inscription chronologique')],
          ['demeurer obligatoire', b('to remain mandatory', 'rester imposé à tout le personnel')],
          ['après accord de', b('subject to approval from', 'une fois l’accord obtenu de')],
          ['être désactivé dès', b('to be deactivated starting from', 'cesser de fonctionner à partir de')],
          ['être rétabli le', b('to be restored on', 'reprendre son fonctionnement normal le')],
          ['à distance', b('remotely (off-site)', 'depuis chez soi via internet')],
        ],
      ),
      doc(
        DOC_FORMATION_INTERNE,
        b('What applies to an employee who wants to take "Excel avancé" in autumn?', 'Que doit savoir un employé qui souhaite suivre l’atelier « Excel avancé » à l’automne ?'),
        [
          b('It is optional, capped at 16 people per group, and confirmed first come, first served with manager approval.', 'Il est facultatif, limité à 16 places et validé par ordre d’arrivée après accord du gestionnaire.'),
          b('It is mandatory for all staff before November 15.', 'Il est obligatoire pour tout le personnel avant le 15 novembre.'),
          b('Registration guarantees a spot immediately without talking to his manager.', 'L’inscription garantit la place sans accord du gestionnaire.'),
          b('Groups accommodate up to 60 participants at once.', 'Les groupes accueillent jusqu’à 60 personnes à la fois.'),
        ],
        {
          timer: 45,
          explain: b('Only "Cybersécurité 2026" is mandatory; Excel avancé is voluntary, capped at 16 seats, validated by arrival order after manager approval ("après accord de votre gestionnaire").', 'Seule la cybersécurité est obligatoire ; les autres ateliers sont volontaires, limités à 16 places et validés par ordre d’arrivée après accord du supérieur.'),
        },
      ),
      doc(
        DOC_CHANGEMENT_HORAIRE,
        b('Can an employee access files on Saturday afternoon from home or inside the office?', 'Un employé peut-il consulter les dossiers samedi après-midi depuis chez lui ou au bureau ?'),
        [
          b('From home only: the Rue Sainte-Catherine building is closed and badges are deactivated until Monday 6:30 a.m.', 'Depuis chez lui seulement : les locaux sont fermés et les badges désactivés jusqu’à lundi 6 h 30.'),
          b('Inside the office using his badge, because maintenance only happens on Sunday.', 'Au bureau avec son badge, la maintenance n’ayant lieu que le dimanche.'),
          b('Neither at home nor at the office, since the file server is shut off all weekend.', 'Ni chez lui ni au bureau, le serveur étant coupé toute la fin de semaine.'),
          b('Only between Friday 8 p.m. and Saturday 8 a.m.', 'Uniquement entre vendredi 20 h et samedi 8 h.'),
        ],
        {
          timer: 45,
          explain: b('Building closed Saturday (badges off Friday 20:00 to Monday 06:30), yet remote file server stays up all weekend except Sunday 7:00-8:00 a.m.', 'Locaux fermés samedi et badges coupés dès vendredi 20 h, mais le serveur reste accessible à distance samedi après-midi (coupure brève dimanche 7 h-8 h).'),
        },
      ),
      mc(
        P.read,
        [
          b('From Sunday 7 a.m. to 8 a.m. only, during the planned brief outage.', 'Uniquement dimanche entre 7 h et 8 h, lors de la brève coupure annoncée.'),
          b('From Friday 8 p.m. to Monday 6:30 a.m. continuously.', 'Sans interruption de vendredi 20 h à lundi 6 h 30.'),
          b('All day Saturday, so remote work is impossible then.', 'Toute la journée de samedi, rendant le travail à distance impossible.'),
          b('Never: the maintenance affects electricity only, not the server.', 'Jamais : l’intervention touche uniquement l’éclairage sans couper le serveur.'),
        ],
        {
          fr: 'D’après DOC_CHANGEMENT_HORAIRE, à quel moment précis le serveur de fichiers sera-t-il inaccessible ?',
          explain: b('"Sauf brève coupure dimanche entre 7 h et 8 h" isolates that single one-hour remote outage.', 'Le texte précise que le serveur reste accessible à distance « sauf brève coupure dimanche entre 7 h et 8 h ».'),
        },
      ),
      dict(
        'Les inscriptions seront validées par ordre d’arrivée après accord du gestionnaire.',
        {
          voice: 'm2',
          hint: b('Watch "validées" (feminine plural agreeing with "inscriptions") and "d’arrivée".', 'Accord féminin pluriel sur « validées » et accent sur « arrivée ».'),
        },
      ),
      gap(
        P.completeText,
        'Cet atelier est ___ , sauf un module qui ___ obligatoire. L’accès par badge sera ___ vendredi soir et rétabli lundi matin.',
        [['facultatif'], ['demeure'], ['désactivé']],
        {
          choices: [
            ['facultatif', 'illégal', 'gratuit'],
            ['demeure', 'cesse', 'désactive'],
            ['désactivé', 'validé', 'inscrit'],
          ],
          explain: b('Facultatif (optional), demeure obligatoire (remains mandatory), désactivé (deactivated).', 'Atelier facultatif, module qui demeure obligatoire, badge désactivé.'),
        },
      ),
      ord(
        P.order,
        'Le serveur restera joignable à distance durant toute la fin de semaine.',
        {
          tr: b('The server will remain reachable remotely throughout the weekend.', 'Le serveur restera joignable à distance durant toute la fin de semaine.'),
          extra: ['jamais'],
          explain: b('Subject + future verb (restera) + adjective (joignable à distance) + time phrase.', '« Fin de semaine » est la formule courante au Québec/Canada pour week-end.'),
        },
      ),
      conj(
        'joindre',
        b('Present tense (attaching files or reaching a colleague)', 'Présent (joindre une pièce / un service)'),
        [
          ['je', 'joins'],
          ['tu', 'joins'],
          ['il / elle', 'joint'],
          ['nous', 'joignons'],
          ['vous', 'joignez'],
          ['ils / elles', 'joignent'],
        ],
        {
          given: [0, 3],
          explain: b('Verbs in -oindre shift -nd- to -gn- in plural: je joins, nous joignons, vous joignez, ils joignent.', 'Les verbes en -oindre prennent -gn- au pluriel : nous joignons, vous joignez, ils joignent.'),
        },
      ),
      trap(
        b('Do not confuse "désactivé dès vendredi 20 h" with Saturday morning!', 'Ne confondez pas « dès vendredi 20 h » et samedi matin !'),
        b(
          'When a maintenance memo closes a building for Saturday, check **when badge deactivation starts** (*dès le vendredi 12 juin à 20 h*): anyone planning to stay late Friday night at 9 p.m. will already be locked out!',
          'Quand une note ferme les locaux pour le samedi, vérifiez **l’heure exacte de coupure des badges** (*dès le vendredi 12 juin à 20 h*) : rester travailler vendredi soir à 21 h devient déjà impossible !',
        ),
      ),
    ],
    [
      b('In training emails, separate optional workshops from the single mandatory module ("demeure obligatoire").', 'Dans un courriel de formation, isolez les cours volontaires du module qui « demeure obligatoire ».'),
      b('"Par ordre d’arrivée" means spots fill chronologically, often subject to manager approval first.', '« Par ordre d’arrivée » signifie premier inscrit, premier servi, souvent après accord du chef.'),
      b('Watch exact access windows: building badge cutoffs often start the evening before ("dès vendredi 20 h").', 'Contrôlez les horaires exacts : la coupure d’accès commence souvent dès la veille au soir.'),
      b('"Sauf brève coupure" means mostly available, disqualifying extreme choices like "offline all weekend".', '« Sauf brève coupure » rend fausses les options extrêmes du type « coupé tout le week-end ».'),
    ],
    [
      ['par ordre d’arrivée', b('first come, first served', 'selon la chronologie d’inscription')],
      ['demeurer', b('to remain / stay', 'continuer à être dans le même état')],
      ['être désactivé', b('to be deactivated / turned off', 'être mis hors service temporairement')],
      ['être rétabli', b('to be restored', 'reprendre son service normal')],
      ['une coupure', b('a temporary outage / cut', 'interruption brève d’un réseau ou courant')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-06-l5-devoir-note-tef', 'tef26-ce-06-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Workplace Memos', 'Devoir noté type TEF : notes et courriels pro'),
    b('Complete a timed B1 TEF reading assessment covering internal notices, recruitment updates, leave policies, client support rules, and a multi-clause HR synthesis email.', 'Réussir un devoir noté chronométré B1 sur notes de service, recrutement, congés, service client et courriel de synthèse RH.'),
    [
      b('Answer 8 timed B1 workplace reading items within 45 to 60 seconds each', 'Résoudre 8 questions chronométrées B1 en 45 à 60 secondes chacune'),
      b('Track subtle shifts in office procedure, onboarding schedules, and remote policies', 'Repérer changements de procédure, calendriers d’accueil et conditions de télétravail'),
      b('Cross-check multiple exceptions inside a capstone company-wide directive', 'Croiser plusieurs exceptions dans une directive interne complète'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Workplace Emails & Policies', 'Devoir noté type TEF : courriels et règlements internes'),
        b(
          '**TEF B1 Assignment Rules**: Read the question first, locate the exact clause in the document (**À compter du**, **Sauf**, **Toutefois**, **Sous réserve de**), and eliminate options that exaggerate or miss a condition. Zero penalty on TEF CE: never leave a question unanswered!',
          '**Règles du devoir TEF B1** : lisez la question en premier, ciblez la clause précise (**À compter du**, **Sauf**, **Toutefois**, **Sous réserve de**) et écartez les options exagérées. Aucun point négatif au TEF CE : répondez à chaque question.',
        ),
      ),
      doc(
        {
          look: 'email',
          title: b('Objet : Accueil d’un nouveau stagiaire - Équipe design', 'Objet : Accueil d’un nouveau stagiaire - Équipe design'),
          text: 'De : Nadia Benali <n.benali@studio-mileend.ca>\nÀ : Équipe design\n\nBonjour à tous,\nLéo Moreau rejoint notre studio lundi 8 juin pour un stage de quatre mois.\nSon poste informatique est prêt, mais son accès au serveur client ne sera activé qu’après sa signature de l’accord de confidentialité mardi matin.\nMerci à Marc de l’accompagner lors de la visite des locaux à 9 h 30 lundi.',
        },
        b('When will Léo Moreau gain access to the client server?', 'À quel moment Léo Moreau aura-t-il accès au serveur client ?'),
        [
          b('Only after he signs the confidentiality agreement on Tuesday morning', 'Seulement après avoir signé l’accord de confidentialité mardi matin'),
          b('Immediately at 9:30 a.m. on Monday during the office tour', 'Dès lundi à 9 h 30 pendant la visite des locaux'),
          b('At the end of his four-month internship', 'À la fin de son stage de quatre mois'),
          b('Marc must sign the agreement instead of Léo', 'Marc doit signer l’accord à la place de Léo'),
        ],
        {
          timer: 45,
          explain: b('His computer is ready Monday, yet client server access activates only after signing the confidentiality agreement Tuesday morning.', 'Son poste est prêt lundi, mais l’accès au serveur client dépend de la signature de l’accord mardi matin.'),
        },
      ),
      doc(
        {
          look: 'notice',
          title: b('Mairie d’Annecy - Rappel sur l’usage des véhicules de service', 'Mairie d’Annecy - Rappel sur l’usage des véhicules de service'),
          text: 'NOTE INTERNE - PARC AUTOMOBILE\nLes véhicules de service doivent être restitués avec au moins un quart du plein de carburant et les clés déposées au boîtier sécurisé avant 18 h 30.\nTout déplacement en dehors du département nécessite une autorisation écrite du chef de pôle, y compris lors des missions urgentes.\nL’utilisation privée le week-end demeure strictement prohibée.',
        },
        b('An employee needs a municipal car for an urgent trip outside the department returning at 6:00 p.m. What is required?', 'Un agent doit utiliser une voiture de service pour une mission urgente hors département avec retour à 18 h. Que doit-il respecter ?'),
        [
          b('Get written permission from the division head first, return it before 6:30 p.m. with at least a quarter tank, and put the keys in the secure box.', 'Obtenir l’accord écrit du chef de pôle, rentrer avant 18 h 30 avec au moins un quart de plein et remettre les clés au boîtier.'),
          b('Skip written permission because urgent trips are exempt from approval.', 'Partir sans autorisation écrite car les missions urgentes en sont dispensées.'),
          b('Refill the tank completely and keep the keys until Monday morning.', 'Faire le plein complet et garder les clés jusqu’à lundi matin.'),
          b('Use the vehicle freely on Sunday if it stays inside the department.', 'Utiliser la voiture librement dimanche en restant dans le département.'),
        ],
        {
          timer: 50,
          explain: b('Written authorization applies even for urgent out-of-department trips ("y compris lors des missions urgentes"), plus return before 18:30 with >= 1/4 tank and key drop-off.', 'Autorisation écrite exigée même en urgence (« y compris »), retour avant 18 h 30, au moins 1/4 de carburant et clés au boîtier.'),
        },
      ),
      doc(
        {
          look: 'email',
          title: b('Objet : Délai de réponse aux demandes clients', 'Objet : Délai de réponse aux demandes clients'),
          text: 'De : Service qualité <qualite@banque-avenir.fr>\nÀ : Conseillers clientèle\n\nBonjour,\nDans le cadre de notre charte 2026, tout courriel reçu avant 16 h doit recevoir une réponse personnalisée le jour même.\nSi le dossier demande une vérification technique longue, envoyez impérativement un accusé de réception dans les quatre heures ouvrées en indiquant un délai maximal de réponse de trois jours.',
        },
        b('A client writes at 11 a.m. with a complex technical issue requiring two days of research. What must the advisor do by 3 p.m.?', 'Un client écrit à 11 h pour un dossier technique complexe demandant deux jours d’analyse. Que doit faire le conseiller avant 15 h ?'),
        [
          b('Send an acknowledgement of receipt stating a response deadline of up to three days.', 'Envoyer un accusé de réception précisant un délai maximal de trois jours.'),
          b('Wait until all technical checks are finished in two days before writing back.', 'Attendre la fin de l’analyse dans deux jours avant de répondre.'),
          b('Send a complete final solution the same day before 4 p.m.', 'Donner la solution définitive complète le jour même avant 16 h.'),
          b('Forward the client email directly to the IT repair desk without answering.', 'Transférer le message au service technique sans prévenir le client.'),
        ],
        {
          timer: 50,
          explain: b('Within 4 business hours (11:00 -> 15:00), a complex file requires an acknowledgement of receipt specifying a 3-day max reply window.', 'Pour un dossier long, il faut envoyer sous 4 heures ouvrées un accusé de réception indiquant un délai maximal de 3 jours.'),
        },
      ),
      doc(
        {
          look: 'notice',
          title: b('Cafétéria du siège social - Changement de prestataire', 'Cafétéria du siège social - Changement de prestataire'),
          text: 'INFORMATION AU PERSONNEL\nLa cafétéria fermera pour réaménagement du 22 au 26 juin inclus.\nDurant ces cinq jours, des distributeurs de repas frais seront installés au rez-de-chaussée, et l’espace micro-ondes du 2e étage restera ouvert en continu.\nLes soldes restants sur les cartes actuelles seront automatiquement transférés sur les nouveaux comptes dès le 29 juin.',
        },
        b('What should staff with 24 € left on their cafeteria card do during the June 22-26 closure?', 'Que doivent faire les employés ayant encore 24 € sur leur carte pendant la fermeture du 22 au 26 juin ?'),
        [
          b('Nothing regarding their balance: remaining funds transfer automatically to the new accounts on June 29.', 'Rien concernant leur solde : il sera transféré automatiquement sur les nouveaux comptes le 29 juin.'),
          b('Ask HR for a cash refund before June 22 or lose the 24 €.', 'Réclamer un remboursement en espèces avant le 22 juin sous peine de perte.'),
          b('Spend the entire balance at the vending machines, since old cards expire June 26.', 'Dépenser tout aux distributeurs car les sommes restantes sont perdues le 26 juin.'),
          b('Bring lunch without microwaves, because the 2nd floor dining room is closed.', 'Manger froid, l’espace micro-ondes du 2e étage étant fermé.'),
        ],
        {
          timer: 45,
          explain: b('Remaining card balances transfer automatically ("automatiquement transférés") starting June 29.', 'Les soldes sont transférés automatiquement dès le 29 juin, aucune démarche de remboursement nécessaire.'),
        },
      ),
      doc(
        {
          look: 'email',
          title: b('Objet : Réorganisation du secrétariat médical (Ottawa)', 'Objet : Réorganisation du secrétariat médical (Ottawa)'),
          text: 'De : Direction de la clinique <direction@clinique-rideau.ca>\nÀ : Personnel administratif et médical\n\nChers collègues,\nÀ partir du 1er septembre, l’accueil téléphonique ouvrira dès 7 h 45 au lieu de 8 h 30 afin de réduire l’attente matinale.\nLes plages d’ouverture du soir demeurent inchangées (fermeture à 18 h).\nPar roulement hebdomadaire, un membre du secrétariat assurera la permanence de 7 h 45 ; en contrepartie, il quittera son poste à 16 h 15 ces jours-là.',
        },
        b('How is the early 7:45 a.m. shift organized starting September 1?', 'Comment s’organise la permanence du matin à 7 h 45 à compter du 1er septembre ?'),
        [
          b('Reception staff rotate weekly: whoever starts at 7:45 a.m. finishes earlier at 4:15 p.m.', 'Par rotation hebdomadaire du secrétariat : la personne qui commence à 7 h 45 termine plus tôt à 16 h 15.'),
          b('Everyone in the clinic must arrive at 7:45 a.m. every single day.', 'Tout le personnel médical et administratif doit arriver à 7 h 45 tous les jours.'),
          b('The clinic will now stay open until 7:45 p.m. in the evening.', 'La clinique fermera désormais plus tard le soir à 19 h 45.'),
          b('Telephone reception is cancelled between 7:45 a.m. and 8:30 a.m.', 'L’accueil téléphonique ferme le matin entre 7 h 45 et 8 h 30.'),
        ],
        {
          timer: 50,
          explain: b('Weekly rotation ("roulement hebdomadaire") among reception staff only, compensated by leaving at 16:15 on those days; evening closing stays 18:00.', 'Roulement hebdomadaire au secrétariat avec départ avancé à 16 h 15 ; la fermeture reste à 18 h.'),
        },
      ),
      gap(
        P.completeText,
        'Tout déplacement hors secteur exige une autorisation ___ , y compris en cas d’___ . Pour un dossier long, envoyez un accusé de ___ sous quatre heures.',
        [['écrite'], ['urgence'], ['réception']],
        {
          choices: [
            ['écrite', 'prohibée', 'tardive'],
            ['urgence', 'indemnité', 'permanence'],
            ['réception', 'dérogation', 'rotation'],
          ],
          explain: b('Autorisation écrite (written authorization), en cas d’urgence (in an emergency), accusé de réception (acknowledgement of receipt).', 'Autorisation écrite, cas d’urgence, accusé de réception.'),
        },
      ),
      ord(
        P.order,
        'Les soldes restants seront automatiquement transférés sur les nouveaux comptes.',
        {
          tr: b('Remaining balances will automatically be transferred to the new accounts.', 'Les soldes restants seront automatiquement transférés sur les nouveaux comptes.'),
          extra: ['jamais'],
          explain: b('Subject (Les soldes restants) + seront automatiquement transférés + destination.', 'Adverbe « automatiquement » placé entre « seront » et le participe « transférés ».'),
        },
      ),
      conj(
        'soumettre',
        b('Present tense (submitting a request or report)', 'Présent (soumettre une demande ou un rapport)'),
        [
          ['je', 'soumets'],
          ['tu', 'soumets'],
          ['il / elle', 'soumet'],
          ['nous', 'soumettons'],
          ['vous', 'soumettez'],
          ['ils / elles', 'soumettent'],
        ],
        {
          given: [0, 3],
          explain: b('Like mettre: single t in singular (il soumet), double tt in plural (nous soumettons, ils soumettent).', 'Comme mettre : un seul t au singulier (il soumet), deux t au pluriel (nous soumettons).'),
        },
      ),
      doc(
        {
          look: 'email',
          title: b('Synthèse : Directive 2026 sur les équipements et voyages pros', 'Synthèse : Directive 2026 sur les équipements et voyages pros'),
          text: 'De : Direction financière et RH <direction@nord-horizon.ca>\nÀ : Ensemble des employés (Montréal & Québec)\n\nChers collègues,\n\nÀ compter du 1er octobre, tout achat d’équipement informatique de moins de 250 $ pourra être approuvé directement par votre supérieur immédiat sans passer par le comité d’achat.\nEn revanche, les billets de train ou d’avion doivent toujours être réservés au moins 14 jours avant le départ via l’agence partenaire, sauf urgence client validée par écrit par la vice-présidence.\nEnfin, les indemnités kilométriques en voiture personnelle ne s’appliquent plus aux trajets inférieurs à 15 km aller-retour.',
        },
        b('Capstone decision: Which scenario fully complies with Directive 2026 starting October 1?', 'Synthèse : quel scénario respecte entièrement la directive 2026 à partir du 1er octobre ?'),
        [
          b('An employee gets direct manager approval for a 180 $ headset and books a flight 18 days ahead through the partner agency.', 'Un employé obtient l’accord direct de son supérieur pour un casque à 180 $ et réserve son vol 18 jours avant via l’agence partenaire.'),
          b('A consultant sends a 180 $ keyboard request to the purchasing committee and drives 10 km round trip expecting mileage pay.', 'Un consultant envoie un clavier à 180 $ au comité d’achat et réclame une indemnité kilométrique pour 10 km aller-retour.'),
          b('A manager books a flight 5 days before departure through a personal travel website without vice-president approval.', 'Un cadre réserve un vol 5 jours avant le départ sur un site personnel sans accord écrit de la vice-présidence.'),
          b('An analyst skips manager approval for a 400 $ monitor because the threshold was raised.', 'Un analyste achète un écran à 400 $ sans validation du comité car le seuil a disparu.'),
        ],
        {
          timer: 60,
          explain: b('Equipment < 250 $ (180 $) only needs direct manager approval; travel booked >= 14 days ahead (18 days) via partner agency complies; 10 km (< 15 km) gets no mileage and 400 $ (> 250 $) still needs the committee.', '180 $ (< 250 $) = accord du supérieur direct ; vol réservé 18 jours avant (>= 14 j) via l’agence partenaire = conforme. Les trois autres scénarios violent au moins une clause.'),
        },
      ),
    ],
    [
      b('In multi-clause directives, check EVERY numeric limit: < 250 $, >= 14 days, < 15 km round trip.', 'Dans une directive à plusieurs clauses, vérifiez chaque seuil chiffré (< 250 $, >= 14 jours, < 15 km).'),
      b('Watch conditional triggers like "y compris lors des missions urgentes" which remove expected exemptions.', 'Repérez « y compris lors des missions urgentes », qui supprime une excuse attendue.'),
      b('In client-service policies, separate same-day final replies from interim acknowledgements ("accusé de réception sous 4 h").', 'Dans les chartes qualité, distinguez la réponse finale le jour même et l’accusé de réception sous 4 heures pour les cas complexes.'),
      b('Verify whether an old balance expires or transfers automatically ("automatiquement transférés").', 'Vérifiez si un solde expire ou est transféré automatiquement sans action de votre part.'),
    ],
    [
      ['un accord de confidentialité', b('a non-disclosure agreement (NDA)', 'engagement écrit de protéger des données sensibles')],
      ['prohibé', b('strictly prohibited / banned', 'formellement interdit par le règlement')],
      ['par roulement', b('on a rotating shift basis', 'à tour de rôle entre collègues')],
      ['en contrepartie', b('in return / to compensate', 'en échange ou en compensation')],
      ['un comité d’achat', b('a procurement / purchasing committee', 'instance validant les dépenses importantes')],
    ],
  ),
];

export default lessons;
