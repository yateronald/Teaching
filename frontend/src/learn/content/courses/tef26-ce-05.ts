import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Administrative and municipal letters appear heavily in TEF Reading A2 and carry direct real-world value for TEF Canada / Québec and the TEF IRN 2026 residency track (A2 carte de séjour pluriannuelle, B1 carte de résident, B2 naturalisation). From RAMQ health card renewals and SAAQ permits to French préfecture missing-document notices, CAF housing alerts, and municipal convocations, learn to spot required documents, deadlines, and exact actions fast.',
    'Les courriers administratifs et municipaux occupent une place clé au TEF Compréhension écrite A2 et dans la vie pratique au Canada comme en France (y compris le TEF IRN 2026 : A2 carte de séjour pluriannuelle, B1 carte de résident, B2 naturalisation). Du renouvellement RAMQ ou SAAQ aux courriers de préfecture, CAF, mairie ou Revenu Québec, apprenez à repérer pièces demandées, délais et démarches exigées.',
  ),
  outcomes: [
    b('Scan official letter headers (Objet, dossier number, deadline) to find the core demand immediately', 'Repérer d’un coup d’œil l’objet, la référence et la démarche demandée dans une lettre officielle'),
    b('Spot incomplete-file traps ("datant de moins de 3 mois", "classé sans suite", "suspendu")', 'Éviter les pièges de pièces manquantes (« moins de 3 mois », « classé sans suite », « suspendu »)'),
    b('Decode préfecture appointments (convocation), school forms, and municipal street notices', 'Comprendre convocations en préfecture, courriers scolaires et avis de voirie municipaux'),
    b('Distinguish tax refunds requiring zero action from urgent fine or permit-expiry warnings', 'Distinguer un remboursement automatique sans démarche d’une relance urgente avec pénalité'),
  ],
};

const DOC_MAIRIE_PARKING: Doc = {
  look: 'letter',
  title: b('Mairie de Bordeaux - Service stationnement', 'Mairie de Bordeaux - Service stationnement'),
  text: 'Objet : Renouvellement de votre carte résident (Dossier n° 4419)\n\nMadame,\nVotre abonnement annuel de stationnement arrive à expiration le 30 juin.\nPour le renouveler sans interruption, merci de déposer avant le 15 juin (en mairie ou sur notre portail en ligne) votre dernier avis d’imposition ainsi que la carte grise du véhicule.',
};

const DOC_RAMQ_QUEBEC: Doc = {
  look: 'letter',
  title: b('Régie de l’assurance maladie du Québec (RAMQ)', 'Régie de l’assurance maladie du Québec (RAMQ)'),
  text: 'Objet : Renouvellement de votre carte d’assurance maladie\n\nMonsieur Tremblay,\nVotre carte actuelle vient à échéance le 31 août.\nPrésentez-vous en personne à un point de service avec ce formulaire signé, deux pièces d’identité (dont une avec photo) et une preuve de domicile au Québec. Aucun frais n’est exigé pour ce renouvellement.',
};

const DOC_PREFECTURE_MANQUANT: Doc = {
  look: 'letter',
  title: b('Préfecture du Rhône - Bureau des étrangers', 'Préfecture du Rhône - Bureau des étrangers'),
  text: 'Objet : Pièce justificative manquante - Dossier n° 2026-884\n\nMonsieur,\nLors de l’examen de votre demande de renouvellement de titre de séjour, nous avons constaté que votre dossier est incomplet.\nVeuillez nous transmettre sous 15 jours, via votre espace numérique uniquement, un justificatif de domicile datant de moins de trois mois (facture d’électricité ou quittance de loyer). À défaut, votre demande sera classée sans suite.',
};

const DOC_CAF_LOGEMENT: Doc = {
  look: 'letter',
  title: b('CAF - Caisse d’allocations familiales', 'CAF - Caisse d’allocations familiales'),
  text: 'Objet : Suspension temporaire de votre aide au logement\n\nMadame,\nN’ayant pas reçu à ce jour l’attestation de loyer signée par votre propriétaire, nous sommes contraints de suspendre le versement de votre allocation à compter du 1er mai.\nDès réception de ce document complété en original ou par téléversement sur caf.fr, vos droits reprendront normalement.',
};

const DOC_CONVOCATION_PREF: Doc = {
  look: 'letter',
  title: b('Préfecture de l’Isère - Convocation officielle', 'Préfecture de l’Isère - Convocation officielle'),
  text: 'Objet : Remise de votre titre de séjour\n\nMadame,\nVotre carte de séjour est disponible. Vous êtes convoquée le mardi 12 mai à 9 h 15 au guichet 4.\nPrésentez-vous 15 minutes avant l’heure munie de cette convocation, de votre passeport en cours de validité et de votre ancien titre.\nTout retard supérieur à 10 minutes entraîne l’annulation du créneau et la prise d’un nouveau rendez-vous.',
};

const DOC_ECOLE_LAVAL: Doc = {
  look: 'letter',
  title: b('Centre de services scolaires de Laval', 'Centre de services scolaires de Laval'),
  text: 'Objet : Confirmation d’inscription en maternelle\n\nChers parents,\nL’inscription de votre enfant à l’école primaire des Érables est bien enregistrée pour la rentrée prochaine.\nToutefois, pour finaliser l’ouverture du dossier médical scolaire, merci de remettre au secrétariat une copie du carnet de vaccination à jour avant le 20 août.',
};

const DOC_VOIRIE_QC: Doc = {
  look: 'notice',
  title: b('Ville de Québec - Collecte spéciale des encombrants', 'Ville de Québec - Collecte spéciale des encombrants'),
  text: 'AVIS AUX RÉSIDENTS DE LA RUE SAINT-JEAN\nLa collecte des gros objets (meubles, matelas) aura lieu exceptionnellement le mercredi 6 juin.\nDéposez vos articles au bord du trottoir la veille après 19 h, sans gêner le passage des piétons ni bloquer les bornes d’incendie.',
};

const DOC_REVENU_QC: Doc = {
  look: 'letter',
  title: b('Revenu Québec - Avis de cotisation 2025', 'Revenu Québec - Avis de cotisation 2025'),
  text: 'Objet : Confirmation de remboursement d’impôt\n\nBonjour,\nAprès vérification de votre déclaration de revenus, nous vous confirmons qu’un remboursement de 340,00 $ vous est accordé.\nCette somme sera déposée directement dans votre compte par virement bancaire dans un délai de 10 jours ouvrables.\nAucune démarche supplémentaire n’est requise de votre part.',
};

const DOC_SAAQ_PERMIS: Doc = {
  look: 'letter',
  title: b('SAAQ - Avis d’expiration du permis probatoire', 'SAAQ - Avis d’expiration du permis probatoire'),
  text: 'Objet : Passage au permis de conduire régulier\n\nMadame,\nVotre permis probatoire expire le 14 juillet.\nPour obtenir votre permis régulier sans interruption du droit de conduire, acquittez les droits annuels en ligne ou dans un point de service avant le 14 juillet.\nAttention : conduire avec un permis expiré est passible d’une amende importante.',
};

const DOC_SYNDIC_CHARGES: Doc = {
  look: 'letter',
  title: b('Cabinet Bel-Air Gestion - Régularisation annuelle', 'Cabinet Bel-Air Gestion - Régularisation annuelle'),
  text: 'Objet : Lettre recommandée - Décompte des charges d’eau\n\nMonsieur,\nSuite au relevé annuel des compteurs de l’immeuble, un solde complémentaire de 68,50 € reste à votre charge pour l’année écoulée.\nMerci d’ajouter ce montant au règlement de votre loyer du mois prochain.',
};

const C = 'tef26-ce-05';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-05-l1-official-letter-anatomy', 'tef26-ce-05-l1-anatomie-lettre-officielle'],
    b('Official letters: structure & purpose', 'Structure et objet des courriers officiels'),
    b('Navigate letters from town halls, RAMQ, and municipal offices quickly by locating Objet, documents, and deadlines.', 'Lire vite les courriers de mairie, RAMQ et services publics en repérant objet, pièces et délais.'),
    [
      b('Locate the four key zones of every French official letter in 15 seconds', 'Repérer en 15 secondes les quatre zones clés d’une lettre officielle'),
      b('Understand Canadian (RAMQ, Ville) and French (Mairie, avis d’imposition) document names', 'Connaître les documents courants au Canada (RAMQ) et en France (mairie, carte grise)'),
      b('Identify whether submission must happen in person, by mail, or online', 'Vérifier si le dépôt se fait en personne, par courrier ou sur un portail en ligne'),
    ],
    12,
    [
      exam(
        b('Administrative letters in TEF A2 & TEF IRN 2026', 'Courriers officiels au TEF A2 et au TEF IRN 2026'),
        b(
          'Official letters from a **mairie**, **préfecture**, **RAMQ**, or **CAF** test how well you handle daily civic life (vital both for **TEF Canada / Québec** and for France’s **TEF IRN 2026** reform requiring A2 for a multi-year *carte de séjour*, B1 for *carte de résident*, and B2 for *naturalisation*). Always scan four items first: **Objet -> Action required -> Documents -> Deadline**.',
          'Les courriers d’une **mairie**, **préfecture**, **RAMQ** ou **CAF** vérifient votre autonomie administrative (essentielle au **TEF Canada / Québec** comme dans la réforme **TEF IRN 2026** en France : A2 pour la carte pluriannuelle, B1 pour la carte de résident, B2 pour la naturalisation). Repérez d’abord : **Objet -> Démarche -> Pièces -> Date limite**.',
        ),
      ),
      card(
        b('Anatomy of a Francophone official letter', 'Les quatre zones d’une lettre administrative'),
        b(
          'Every municipal or government letter follows a predictable structure so you can find the answer without reading slowly:',
          'Tout courrier administratif suit un plan fixe qui permet de repérer la réponse très vite :',
        ),
        {
          ex: [
            ['Objet : Renouvellement de votre carte résident', b('Subject line: tells you WHY they are writing.', 'L’objet résume le motif du courrier.')],
            ['Votre carte arrive à échéance le 31 août.', b('Reason / trigger date: when the current right ends.', 'Date d’expiration du document actuel.')],
            ['Merci de déposer avant le 15 juin votre avis d’imposition.', b('Mandatory action + exact document + deadline.', 'Action obligatoire + pièce demandée + échéance.')],
          ],
        },
      ),
      flash(
        b('Official letter core vocabulary', 'Vocabulaire de base des courriers officiels'),
        [
          ['l’objet (m.)', b('subject / purpose of the letter', 'thème principal annoncé en haut de la lettre')],
          ['une pièce justificative', b('supporting official document', 'document prouvant identité, adresse ou revenu')],
          ['arriver à échéance / expirer', b('to expire / reach expiry date', 'arriver à la fin de sa validité')],
          ['un portail en ligne', b('an online citizen portal', 'site web officiel pour déposer ses pièces')],
          ['se présenter en personne', b('to appear in person', 'aller directement sur place au guichet')],
          ['un avis d’imposition', b('annual tax assessment notice (France)', 'document officiel des impôts sur le revenu')],
        ],
      ),
      doc(
        DOC_MAIRIE_PARKING,
        b('What must this Bordeaux resident submit before June 15, and how?', 'Que doit transmettre cette habitante de Bordeaux avant le 15 juin, et comment ?'),
        [
          b('Her latest tax notice and vehicle registration, either at the town hall or via the online portal.', 'Son dernier avis d’imposition et la carte grise, en mairie ou sur le portail en ligne.'),
          b('Her passport only, strictly in person at the town hall.', 'Son passeport uniquement, obligatoirement en personne à la mairie.'),
          b('Her driving licence by June 30 after her pass expires.', 'Son permis de conduire avant le 30 juin après expiration.'),
          b('Nothing, the parking pass renews automatically.', 'Rien, la carte de stationnement se renouvelle automatiquement.'),
        ],
        {
          explain: b('Before June 15, in person ("en mairie") OR online ("portail en ligne"), submit tax notice ("avis d’imposition") + vehicle registration ("carte grise").', 'Avant le 15 juin, en mairie ou sur le portail en ligne, il faut déposer avis d’imposition et carte grise.'),
        },
      ),
      doc(
        DOC_RAMQ_QUEBEC,
        b('How much does Monsieur Tremblay pay to renew his Québec health card, and where must he go?', 'Combien M. Tremblay paie-t-il pour renouveler sa carte RAMQ, et où doit-il aller ?'),
        [
          b('Nothing; he must go in person to a service point with the signed form, two IDs, and Québec proof of address.', 'Rien ; il doit se présenter en personne à un point de service avec formulaire, deux pièces d’identité et preuve de domicile.'),
          b('50 $; he can mail the form from home.', '50 $ ; il peut envoyer le formulaire par la poste.'),
          b('Nothing; he can upload his photo online without going anywhere.', 'Rien ; il envoie sa photo en ligne sans se déplacer.'),
          b('He only needs one identity card without proof of address.', 'Une seule pièce d’identité sans preuve de domicile suffit.'),
        ],
        {
          explain: b('"Présentez-vous en personne" (go in person), two IDs (at least one with photo) + proof of address + signed form, and "Aucun frais n’est exigé" (free).', 'Déplacement en personne exigé avec formulaire signé, deux pièces d’identité et preuve de domicile ; renouvellement gratuit.'),
        },
      ),
      sort(
        b('Sort each letter phrase into Required documents or Action / Deadline.', 'Classez : Pièces justificatives ou Démarche / Délai.'),
        [b('Required documents', 'Pièces justificatives'), b('Action / Deadline', 'Démarche / Délai')],
        [
          ['Dernier avis d’imposition', 0],
          ['Déposer avant le 15 juin', 1],
          ['Carte grise du véhicule', 0],
          ['Se présenter en personne au guichet', 1],
          ['Preuve de domicile au Québec', 0],
          ['Valable jusqu’au 31 août', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['la carte grise', b('vehicle registration document (France)', 'certificat d’immatriculation d’un véhicule')],
          ['à échéance', b('expiring / falling due', 'à la date de fin de validité')],
          ['sans interruption', b('without a gap / seamlessly', 'de façon continue sans coupure')],
          ['un point de service', b('an official service office / counter', 'bureau d’accueil des usagers')],
          ['aucun frais exigé', b('no fee charged (free)', 'entièrement gratuit')],
        ],
      ),
      gap(
        P.completeText,
        'D’après l’___ de cette lettre, votre carte va bientôt ___ . Merci de déposer vos pièces ___ avant la fin du mois.',
        [['objet'], ['expirer'], ['justificatives']],
        {
          choices: [
            ['objet', 'impôt', 'guichet'],
            ['expirer', 'signer', 'déposer'],
            ['justificatives', 'gratuites', 'annuelles'],
          ],
          explain: b('Objet (subject), expirer (expire), pièces justificatives (supporting documents).', 'L’objet de la lettre annonce que la carte va expirer et demande les pièces justificatives.'),
        },
      ),
      ord(
        P.order,
        'Merci de fournir une preuve de domicile récente.',
        {
          tr: b('Please provide recent proof of address.', 'Merci de fournir une preuve de domicile récente.'),
          extra: ['ancienne'],
          explain: b('Polite official request: Merci de + infinitive (fournir) + noun phrase (une preuve de domicile récente).', 'Formule administrative polie : Merci de fournir + document + adjectif.'),
        },
      ),
      mc(
        P.read,
        [
          b('Renew her resident parking pass before it expires on June 30.', 'Renouveler sa carte de stationnement résident avant l’expiration du 30 juin.'),
          b('Pay a fine for illegal parking in Bordeaux.', 'Payer une amende pour stationnement interdit à Bordeaux.'),
          b('Sell her vehicle before June 15.', 'Vendre son véhicule avant le 15 juin.'),
          b('Cancel her municipal tax notice.', 'Annuler son avis d’imposition municipal.'),
        ],
        {
          fr: 'Dans DOC_MAIRIE_PARKING, quel est le but principal du courrier envoyé par la mairie ?',
          explain: b('The subject line ("Objet : Renouvellement...") states the purpose clearly: renewing the parking pass before it expires.', 'L’objet (« Renouvellement de votre carte résident ») donne immédiatement le motif de la lettre.'),
        },
      ),
      conj(
        'fournir',
        b('Present tense (providing official documents)', 'Présent (fournir un justificatif)'),
        [
          ['je', 'fournis'],
          ['tu', 'fournis'],
          ['il / elle', 'fournit'],
          ['nous', 'fournissons'],
          ['vous', 'fournissez'],
          ['ils / elles', 'fournissent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -ir verb (-iss- in plural): vous fournissez les justificatifs demandés.', 'Verbe régulier en -ir avec -iss- au pluriel : nous fournissons, vous fournissez.'),
        },
      ),
    ],
    [
      b('Always read "Objet :" first: it summarises the purpose of an official letter in one line.', 'Lisez d’abord « Objet : » : cette ligne résume immédiatement le but du courrier.'),
      b('Check whether a letter requires going "en personne", sending by mail, or uploading via "portail en ligne".', 'Vérifiez si l’envoi doit se faire en personne, par courrier ou sur le portail en ligne.'),
      b('Learn classic Canadian and French civic nouns: RAMQ, carte grise, avis d’imposition, preuve de domicile.', 'Retenez les termes civiques clés : RAMQ, carte grise, avis d’imposition, preuve de domicile.'),
      b('Note two deadlines when both appear: when the card expires (30 juin) vs when to apply (avant le 15 juin).', 'Distinguez la date d’expiration (30 juin) et la date limite d’envoi du dossier (avant le 15 juin).'),
    ],
    [
      ['l’objet (d’une lettre)', b('the subject line', 'motif résumé en haut du courrier')],
      ['la carte grise', b('vehicle registration card (France)', 'document officiel d’immatriculation d’une voiture')],
      ['un avis d’imposition', b('official income tax notice', 'document fiscal annuel')],
      ['arriver à échéance', b('to expire / fall due', 'atteindre la date limite de validité')],
      ['un guichet', b('a service desk / counter', 'comptoir d’accueil dans une administration')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-05-l2-missing-docs-deadlines-traps', 'tef26-ce-05-l2-pieces-manquantes-et-delais'],
    b('Missing documents & administrative traps', 'Pièces manquantes et pièges administratifs'),
    b('Distinguish paused vs rejected files, understand "moins de 3 mois" rules, and catch "à défaut" warnings.', 'Distinguer dossier suspendu et rejeté, comprendre la règle des « moins de 3 mois » et repérer les mises en demeure.'),
    [
      b('Tell the difference between "classé sans suite" (closed/cancelled) and "suspendu" (paused until fixed)', 'Distinguer « classé sans suite » (demande annulée) et « suspendu » (mis en attente)'),
      b('Apply the "datant de moins de trois mois" recency rule on proof-of-address requests', 'Appliquer la règle de validité « datant de moins de trois mois » pour les justificatifs'),
      b('Spot mandatory transmission channels ("via votre espace numérique uniquement")', 'Repérer les voies de dépôt obligatoires (« espace numérique uniquement »)'),
    ],
    12,
    [
      trap(
        b('The "Outdated proof" and "Paused vs Rejected" trap', 'Le piège du document trop ancien et du dossier suspendu'),
        b(
          'Préfecture and CAF letters test two subtle details:\n1. **Recency**: A utility bill from 6 months ago is **rejected** when the letter demands a proof **datant de moins de trois mois** (under 3 months old).\n2. **Status**: **Suspendu** (paused temporarily while waiting for one form) is NOT permanent refusal: payments resume once you send the form! **Classé sans suite** means your file is closed/dropped if you miss the deadline (**à défaut**).',
          'Les courriers de préfecture et de la CAF testent deux nuances précises :\n1. **Ancienneté** : une facture de 6 mois est **refusée** si la lettre exige un justificatif **datant de moins de trois mois**.\n2. **Statut** : **suspendu** signifie en pause provisoire (les versements reprennent dès réception !), alors que **classé sans suite** signifie que la demande est fermée si vous ne répondez pas (**à défaut**).',
        ),
      ),
      tip(
        b('Read "à défaut" and "dès réception" carefully', 'Lisez bien « à défaut » et « dès réception »'),
        b(
          '• **À défaut, …**: introduces the penalty if you fail to send the missing item on time.\n• **Dès réception de…**: triggers resumption or approval as soon as the agency receives your paper.\n• **Uniquement par…**: disqualifies mailing paper if it says *espace numérique uniquement*!',
          '• **À défaut, …** annonce la conséquence négative si vous n’envoyez pas la pièce à temps.\n• **Dès réception de…** indique que le dossier ou paiement reprend aussitôt le document reçu.\n• **Uniquement par…** interdit l’envoi papier s’il est écrit *espace numérique uniquement* !',
        ),
      ),
      flash(
        b('File status & missing-document terms', 'Vocabulaire des dossiers incomplets'),
        [
          ['datant de moins de 3 mois', b('dated within the last 3 months', 'émis il y a moins de trois mois')],
          ['classé sans suite', b('closed with no further action / dropped', 'dossier annulé faute de réponse')],
          ['suspendu temporairement', b('temporarily paused / suspended', 'arrêté provisoirement en attendant une pièce')],
          ['à défaut', b('failing that / otherwise', 'si cela n’est pas fait dans le délai')],
          ['le téléversement', b('uploading a file online', 'envoi d’un document numérisé sur un site')],
          ['une quittance de loyer', b('a rent receipt from the landlord', 'reçu prouvant le paiement mensuel du loyer')],
        ],
      ),
      doc(
        DOC_PREFECTURE_MANQUANT,
        b('To save residence permit application #2026-884, what must the applicant do?', 'Pour éviter l’annulation du dossier n° 2026-884, que doit faire le demandeur ?'),
        [
          b('Upload an electricity bill or rent receipt issued under 3 months ago on his online portal within 15 days.', 'Téléverser sur son espace numérique, sous 15 jours, une facture d’électricité ou quittance de moins de 3 mois.'),
          b('Mail an old electricity bill from last year by registered letter.', 'Envoyer par lettre recommandée une facture d’électricité de l’an dernier.'),
          b('Visit the préfecture desk immediately with no appointment.', 'Se rendre au guichet de la préfecture sans rendez-vous.'),
          b('Do nothing, because the file will continue processing automatically.', 'Ne rien faire, car le dossier poursuit son traitement seul.'),
        ],
        {
          explain: b('Two conditions: recent proof (< 3 months) AND online only ("via votre espace numérique uniquement") within 15 days, otherwise dropped ("classée sans suite").', 'Deux conditions : pièce datant de moins de 3 mois ET envoi uniquement par l’espace numérique sous 15 jours.'),
        },
      ),
      doc(
        DOC_CAF_LOGEMENT,
        b('Why has the housing allowance stopped on May 1, and will it start again?', 'Pourquoi l’aide au logement s’arrête-t-elle le 1er mai, et va-t-elle reprendre ?'),
        [
          b('The CAF is missing the landlord-signed rent certificate; payments will resume as soon as it arrives.', 'Il manque l’attestation de loyer signée par le propriétaire ; les versements reprendront dès sa réception.'),
          b('The tenant moved out and permanently lost all eligibility.', 'La locataire a déménagé et perdu définitivement tout droit.'),
          b('The CAF made an arithmetic error and will refund it next year.', 'La CAF a fait une erreur de calcul et paiera l’an prochain.'),
          b('Only paper originals sent by courier are accepted on caf.fr.', 'Seul l’original papier envoyé par coursier est accepté.'),
        ],
        {
          explain: b('Missing landlord-signed "attestation de loyer"; once uploaded on caf.fr or sent in original, rights resume normally ("reprendront normalement").', 'L’aide est suspendue faute d’attestation signée par le propriétaire, mais elle reprendra dès réception sur caf.fr ou en original.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The application will be closed and dropped if the missing document is not sent on time.', 'La demande sera fermée et abandonnée si la pièce manquante n’est pas envoyée à temps.'),
          b('The residence permit will be mailed directly to the applicant’s home.', 'La carte de séjour sera envoyée directement au domicile.'),
          b('The applicant automatically receives a 15-day extension forever.', 'Le demandeur obtient automatiquement un délai infini.'),
          b('The préfecture will send an employee to collect the document.', 'La préfecture enverra un agent chercher le papier.'),
        ],
        {
          fr: 'Dans un courrier de préfecture, que signifie : « À défaut, votre demande sera classée sans suite » ?',
          explain: b('"Classée sans suite" is the standard French legal formula meaning the file is closed without approval.', '« Classée sans suite » signifie que l’administration ferme le dossier sans donner suite favorable.'),
        },
      ),
      gap(
        P.completeText,
        'Votre dossier est actuellement ___ . Veuillez envoyer un justificatif ___ de moins de trois mois ; à défaut, votre demande sera classée sans ___ .',
        [['incomplet'], ['datant'], ['suite']],
        {
          choices: [
            ['incomplet', 'signé', 'numérique'],
            ['datant', 'payant', 'reprenant'],
            ['suite', 'loyer', 'quittance'],
          ],
          explain: b('Dossier incomplet (incomplete file), datant de moins de trois mois (dated under 3 months), classée sans suite (dropped).', 'Dossier incomplet, justificatif datant de moins de trois mois, classée sans suite.'),
        },
      ),
      sort(
        b('Sort each status into File active / resumes or File blocked / missing step.', 'Classez : Dossier actif / reprise ou Dossier bloqué / pièce attendue.'),
        [b('File active / resumes', 'Dossier actif / reprise'), b('File blocked / missing step', 'Dossier bloqué / pièce attendue')],
        [
          ['En cours d’instruction', 0],
          ['Dossier incomplet', 1],
          ['Vos droits reprendront dès réception', 0],
          ['Versements suspendus à compter du 1er mai', 1],
          ['Demande validée avec succès', 0],
          ['Pièce manquante sous 15 jours', 1],
        ],
      ),
      ord(
        P.order,
        'Votre dossier restera bloqué jusqu’à réception de l’attestation.',
        {
          tr: b('Your file will remain blocked until the certificate is received.', 'Votre dossier restera bloqué jusqu’à réception de l’attestation.'),
          extra: ['jamais'],
          explain: b('Votre dossier restera bloqué + jusqu’à réception + de l’attestation.', 'Expression administrative classique : « jusqu’à réception de + document ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['classé sans suite', b('closed / dropped with no action', 'demande annulée et fermée')],
          ['en cours d’instruction', b('currently being reviewed / processed', 'en train d’être examiné')],
          ['suspendu', b('temporarily paused', 'interrompu provisoirement')],
          ['une quittance de loyer', b('monthly rent payment receipt', 'reçu du propriétaire attestant le paiement')],
          ['à régulariser', b('must be fixed / brought up to date', 'à corriger ou compléter rapidement')],
        ],
      ),
      dict(
        'Veuillez envoyer une copie de votre facture datant de moins de trois mois.',
        {
          voice: 'f2',
          hint: b('Watch "Veuillez" (-ez) and "datant de" (present participle).', 'Attention à « Veuillez » et « datant de ».'),
        },
      ),
    ],
    [
      b('Check proof dates carefully: "datant de moins de 3 mois" invalidates older bills or rent receipts.', 'Contrôlez la date des justificatifs : « datant de moins de 3 mois » rend invalides les anciennes factures.'),
      b('Distinguish "suspendu" (temporarily paused until you send the missing item) from "classé sans suite" (closed).', 'Distinguez « suspendu » (en pause jusqu’à envoi) et « classé sans suite » (demande annulée).'),
      b('"Via votre espace numérique uniquement" forbids paper mail or counter drop-offs.', '« Via votre espace numérique uniquement » interdit l’envoi postal ou le dépôt papier au guichet.'),
      b('Always spot "à défaut" (otherwise): it tells you the exact penalty for missing the deadline.', 'Repérez « à défaut » : cela précise la sanction si le délai n’est pas respecté.'),
    ],
    [
      ['une attestation de loyer', b('a landlord rent certificate', 'formulaire rempli par le propriétaire')],
      ['téléverser', b('to upload (a scanned file)', 'envoyer un fichier sur un portail en ligne')],
      ['classer sans suite', b('to close a file with no action', 'clôturer un dossier sans l’approuver')],
      ['à défaut', b('failing that / otherwise', 'en cas de non-respect de la consigne')],
      ['en cours d’instruction', b('under review / in progress', 'actuellement examiné par les services')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-05-l3-appointments-school-municipal', 'tef26-ce-05-l3-convocations-ecole-et-commune'],
    b('Appointments, school notices & town hall', 'Convocations, école et avis municipaux'),
    b('Read préfecture appointment rules, school registration follow-ups, and municipal waste notices under exam timing.', 'Maîtriser convocations en préfecture, suivis scolaires et avis municipaux en temps limité.'),
    [
      b('Catch early-arrival rules, required originals, and late penalties on official convocations', 'Repérer heure d’arrivée conseillée, originaux obligatoires et pénalité de retard sur une convocation'),
      b('Separate partial confirmation from remaining conditions in school letters ("Toutefois…")', 'Repérer une condition restante après confirmation dans un courrier d’école (« Toutefois… »)'),
      b('Verify curb placement hours and sidewalk rules on municipal collection notices', 'Vérifier horaires de dépôt et consignes de trottoir dans les avis municipaux'),
    ],
    13,
    [
      exam(
        b('Reading official appointments ("convocations") in 45 seconds', 'Lire une convocation officielle en 45 secondes'),
        b(
          'When an administration sends a **convocation** (for a residence card, civic exam, or school desk), never look ONLY at the appointment time (`9 h 15`). Check **how early to arrive** (`15 minutes avant`), **exact desk number** (`guichet 4`), **exact originals** (`passeport en cours de validité + ancien titre`), and **what happens if you arrive late** (`retard > 10 min`).',
          'Sur une **convocation** (remise de titre, examen civique, entretien), ne regardez jamais SEULEMENT l’heure (`9 h 15`). Vérifiez **l’avance demandée** (`15 minutes avant`), le **guichet exact**, les **originaux à apporter** (`passeport valide + ancien titre`) et la **règle en cas de retard** (`retard > 10 min`).',
        ),
      ),
      doc(
        DOC_CONVOCATION_PREF,
        b('When should the applicant arrive at counter 4, and what happens if she reaches the desk at 9:30 a.m.?', 'À quelle heure doit-elle arriver au guichet 4, et que se passe-t-il si elle arrive à 9 h 30 ?'),
        [
          b('Arrive at 9:00 a.m.; arriving at 9:30 a.m. (15 min late) cancels her slot and forces a new booking.', 'Arriver à 9 h 00 ; arriver à 9 h 30 (15 min de retard) annule le créneau et oblige à reprendre rendez-vous.'),
          b('Arrive at 9:15 a.m.; at 9:30 a.m. she will still be served after a short wait.', 'Arriver à 9 h 15 ; à 9 h 30 elle passe simplement après une courte attente.'),
          b('Arrive at 9:00 a.m.; she only needs to bring a photocopy of her passport.', 'Arriver à 9 h 00 ; une simple photocopie du passeport suffit.'),
          b('The residence card will be mailed home automatically if she is late.', 'La carte sera envoyée par la poste si elle est en retard.'),
        ],
        {
          timer: 45,
          explain: b('15 minutes before 9:15 a.m. = 9:00 a.m. Arriving at 9:30 is 15 minutes late (> 10 minutes), which cancels the slot and requires rebooking.', '15 min avant 9 h 15 = 9 h 00. À 9 h 30, le retard dépasse 10 minutes : le rendez-vous est annulé et à reprendre.'),
        },
      ),
      doc(
        DOC_ECOLE_LAVAL,
        b('Has the child’s kindergarten registration at Les Érables been finalized?', 'L’inscription de l’enfant à l’école des Érables est-elle entièrement terminée ?'),
        [
          b('The school place is registered, yet parents must still drop off the updated vaccination booklet before August 20.', 'La place est enregistrée, mais les parents doivent encore déposer le carnet de vaccination avant le 20 août.'),
          b('No, the child was rejected for lack of space.', 'Non, l’inscription a été refusée faute de place.'),
          b('Yes, nothing else is required before September.', 'Oui, aucun autre document n’est demandé avant septembre.'),
          b('Parents must email the vaccination booklet on September 10.', 'Les parents doivent envoyer le carnet par courriel le 10 septembre.'),
        ],
        {
          timer: 45,
          explain: b('Confirmed registration, YET ("Toutefois") the up-to-date vaccination record must be handed in to the school office ("secrétariat") before August 20.', 'L’inscription est confirmée, MAIS il reste à remettre le carnet de vaccination à jour au secrétariat avant le 20 août.'),
        },
      ),
      doc(
        DOC_VOIRIE_QC,
        b('How should Rue Saint-Jean residents put out an old mattress for the special pickup?', 'Comment les habitants de la rue Saint-Jean doivent-ils sortir un vieux matelas pour cette collecte ?'),
        [
          b('Place it at the curb after 7 p.m. on Tuesday June 5, keeping sidewalks and fire hydrants clear.', 'Le déposer au bord du trottoir mardi 5 juin après 19 h, sans gêner piétons ni bornes d’incendie.'),
          b('Leave it in the middle of the sidewalk on Tuesday morning.', 'Le poser au milieu du trottoir dès mardi matin.'),
          b('Drop it off on Wednesday afternoon after 7 p.m.', 'Le sortir mercredi soir après 19 h.'),
          b('Wait for city workers to come inside the apartment.', 'Attendre que les employés entrent le chercher dans le logement.'),
        ],
        {
          timer: 40,
          explain: b('Pickup is Wednesday June 6, so "la veille après 19 h" = Tuesday June 5 after 7 p.m., without blocking pedestrians or hydrants ("bornes d’incendie").', 'La collecte a lieu mercredi 6 juin : « la veille après 19 h » correspond à mardi 5 juin après 19 h, trottoir et bornes dégagés.'),
        },
      ),
      dlg(
        b('At the préfecture reception desk', 'À l’accueil de la préfecture'),
        b('You arrive at 8:55 a.m. for your 9:15 a.m. appointment (DOC_CONVOCATION_PREF) and verify your documents with the receptionist.', 'Vous arrivez à 8 h 55 pour votre convocation de 9 h 15 et vérifiez vos pièces à l’accueil.'),
        [['Usager', 'f'], ['Agent d’accueil', 'm']],
        [
          [0, 'Bonjour monsieur, j’ai une convocation à 9 h 15 au guichet 4 pour retirer mon titre de séjour.', 'Hello sir, I have an appointment at 9:15 a.m. at counter 4 to pick up my residence card.'],
          [1, 'Parfait, vous êtes bien en avance comme demandé. Avez-vous les trois documents indiqués sur la lettre ?', 'Great, you arrived early as requested. Do you have the three documents listed on the letter?'],
          [0, {
            options: [
              'Oui : ma convocation imprimée, mon passeport en cours de validité et mon ancien titre de séjour.',
              'J’ai oublié mon ancien titre, mais j’ai une vieille facture d’eau.',
              'Je n’ai pas de passeport sur moi, juste une carte de bus.',
            ],
            explain: b('DOC_CONVOCATION_PREF lists exactly: this notice ("convocation"), valid passport ("passeport en cours de validité"), and old residence card ("ancien titre").', 'La lettre exige la convocation, le passeport valide et l’ancien titre de séjour.'),
          }],
          [1, 'Tout est en ordre ! Patientez devant le guichet 4, on va vous appeler à 9 h 15.', 'Everything is in order! Please wait by counter 4, they will call you at 9:15.'],
        ],
      ),
      dict(
        'Présentez-vous au guichet quinze minutes avant l’heure du rendez-vous.',
        {
          voice: 'm',
          hint: b('Hyphenate "Présentez-vous" and "rendez-vous".', 'Traits d’union dans « Présentez-vous » et « rendez-vous ».'),
        },
      ),
      gap(
        P.completeText,
        'Vous êtes ___ à 9 h 15 au guichet 4. Tout retard de plus de 10 minutes ___ un nouveau rendez-vous. Pour les gros objets, déposez-les au bord du ___ la veille au soir.',
        [['convoquée'], ['entraîne'], ['trottoir']],
        {
          choices: [
            ['convoquée', 'refusée', 'garée'],
            ['entraîne', 'interdit', 'remet'],
            ['trottoir', 'guichet', 'secrétariat'],
          ],
          explain: b('Convoquée (summoned/scheduled), entraîne (leads to / triggers), trottoir (sidewalk/curb).', 'Vous êtes convoquée, le retard entraîne un nouveau rendez-vous, dépôt au bord du trottoir.'),
        },
      ),
      sort(
        b('Sort each appointment rule into Mandatory to attend or Forbidden / Causes cancellation.', 'Classez : Obligatoire pour venir ou Interdit / Cause annulation.'),
        [b('Mandatory to attend', 'Obligatoire pour venir'), b('Forbidden / Causes cancellation', 'Interdit / Cause annulation')],
        [
          ['Arriver 15 minutes en avance', 0],
          ['Retard supérieur à 10 minutes', 1],
          ['Passeport en cours de validité', 0],
          ['Oublier son ancien titre de séjour', 1],
          ['Remettre le carnet de vaccination avant le 20 août', 0],
          ['Bloquer une borne d’incendie sur le trottoir', 1],
        ],
      ),
      ord(
        P.order,
        'Tout retard important oblige à prendre un autre rendez-vous.',
        {
          tr: b('Any major delay forces you to book another appointment.', 'Tout retard important oblige à prendre un autre rendez-vous.'),
          extra: ['gratuit'],
          explain: b('Tout retard important + oblige à + prendre un autre rendez-vous.', 'Verbe administratif clé : « obliger à + infinitif ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['une convocation', b('official appointment notice', 'lettre fixant jour, heure et lieu de passage')],
          ['en cours de validité', b('currently valid / unexpired', 'non expiré à la date du jour')],
          ['les encombrants', b('bulky household waste (furniture)', 'gros objets jetés lors de collectes spéciales')],
          ['une borne d’incendie', b('fire hydrant', 'prise d’eau rouge pour les pompiers')],
          ['le secrétariat', b('administrative / school office', 'bureau qui gère dossiers et inscriptions')],
        ],
      ),
      say(
        'Bonjour monsieur, j’ai une convocation à neuf heures quinze au guichet quatre.',
        b('Hello sir, I have an appointment at 9:15 a.m. at counter 4.', 'Bonjour monsieur, j’ai une convocation à neuf heures quinze au guichet quatre.'),
        { tip: b('Sound clear on numbers ("neuf heures quinze" = 9:15) with liaison in "neuf_heures".', 'Liaison en v sonore dans « neuf_heures » (neuv-heures).') },
      ),
    ],
    [
      b('Official convocations list TWO times: the appointment time AND how early you must arrive (e.g. 15 min avant).', 'Une convocation indique souvent l’heure du rendez-vous ET l’avance exigée (ex. 15 min avant).'),
      b('"Toutefois" in a school or city reply adds a remaining requirement despite initial confirmation.', '« Toutefois » dans un courrier confirmant une place introduit une dernière condition à remplir.'),
      b('Check "la veille" (the evening before) on municipal waste notices: Wednesday pickup means Tuesday night drop-off.', '« La veille » sur un avis municipal désigne le soir précédent (collecte mercredi = dépôt mardi soir).'),
      b('Always bring valid originals ("en cours de validité") and any previous card ("ancien titre") when summoned.', 'Apportez toujours originaux valides (« en cours de validité ») et ancien titre lors d’une convocation.'),
    ],
    [
      ['une convocation', b('an official appointment summons', 'lettre officielle donnant date, heure et guichet')],
      ['les encombrants (m.)', b('bulky waste items', 'meubles, matelas et gros appareils jetés')],
      ['en cours de validité', b('valid / not expired', 'toujours valable aujourd’hui')],
      ['entraîner', b('to cause / result in', 'avoir pour conséquence directe')],
      ['la veille', b('the day / evening before', 'le jour juste avant une date donnée')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-05-l4-tax-permit-postal-notices', 'tef26-ce-05-l4-impots-permis-et-courriers-recommandes'],
    b('Taxes, driving permits & registered mail', 'Impôts, permis de conduire et recommandés'),
    b('Decode Revenu Québec tax refunds, SAAQ permit renewals, and registered building charge letters cleanly.', 'Comprendre avis de cotisation Revenu Québec, lettres SAAQ sur le permis et recommandés de régularisation.'),
    [
      b('Distinguish automated refunds ("Aucune démarche requise") from urgent fines or fees', 'Distinguer remboursement automatique (« Aucune démarche requise ») et paiement urgent'),
      b('Understand driving-licence status transitions (probatoire -> régulier) and penalties', 'Comprendre le passage du permis probatoire au permis régulier et les sanctions'),
      b('Read registered landlord/syndic notices adjusting annual building charges', 'Lire un courrier recommandé de régularisation de charges d’immeuble'),
    ],
    13,
    [
      card(
        b('Tax letters, permit renewals & registered mail (LRAR)', 'Impôts, permis et lettres recommandées'),
        b(
          'Official financial and permit letters often fall into two opposite categories:\n• **Good news / No action needed**: *Un remboursement de 340 $ sera déposé par virement. Aucune démarche n’est requise.*\n• **Urgent action / Penalty**: *Acquittez les droits avant le 14 juillet* or *Passible d’une amende* (risks a fine!) or *Solde complémentaire à joindre au loyer*.\n• **Lettre recommandée (LRAR)**: formal registered mail carrying legal proof of delivery.',
          'Les courriers fiscaux ou de permis se divisent en deux cas opposés :\n• **Bonne nouvelle / Rien à faire** : *Remboursement par virement sous 10 jours. Aucune démarche n’est requise.*\n• **Action urgente / Risque** : *Acquittez les droits avant le 14 juillet*, *Passible d’une amende* ou *Solde à joindre au loyer*.\n• **Lettre recommandée (LRAR)** : courrier officiel remis contre signature comme preuve légale.',
        ),
      ),
      flash(
        b('Tax, permit & registered-mail vocabulary', 'Vocabulaire impôts, permis et courriers officiels'),
        [
          ['un avis de cotisation', b('official tax assessment notice (Canada)', 'document confirmant l’impôt calculé ou remboursé')],
          ['aucune démarche requise', b('no action required on your part', 'vous n’avez rien à envoyer ni à faire')],
          ['acquitter les droits', b('to pay the official fees', 'régler la taxe ou le tarif administratif')],
          ['passible d’une amende', b('subject to a fine / punishable by fine', 'risque une pénalité financière')],
          ['une lettre recommandée', b('registered mail (signed proof)', 'courrier remis contre signature')],
          ['une régularisation', b('annual balance adjustment / settlement', 'ajustement final entre provisions et réel')],
        ],
      ),
      doc(
        DOC_REVENU_QC,
        b('What must the taxpayer do after reading this Revenu Québec notice?', 'Que doit faire le contribuable après avoir lu cet avis de Revenu Québec ?'),
        [
          b('Nothing; the 340,00 $ refund will arrive automatically by bank transfer within 10 business days.', 'Rien ; les 340,00 $ arriveront automatiquement par virement dans un délai de 10 jours ouvrables.'),
          b('Send a cheque for 340,00 $ to Revenu Québec within 10 days.', 'Envoyer un chèque de 340,00 $ à Revenu Québec sous 10 jours.'),
          b('Go in person to a Revenu Québec counter to sign a receipt.', 'Aller signer un reçu au guichet de Revenu Québec.'),
          b('Submit a second income tax return immediately.', 'Envoyer tout de suite une deuxième déclaration de revenus.'),
        ],
        {
          timer: 45,
          explain: b('A refund ("remboursement") is granted, sent by bank transfer in 10 working days, and "Aucune démarche supplémentaire n’est requise".', 'Un remboursement de 340 $ arrive par virement sous 10 jours ouvrables sans aucune démarche à faire.'),
        },
      ),
      doc(
        DOC_SAAQ_PERMIS,
        b('What risk does the driver face if she drives on July 18 without having paid the annual fees?', 'Quel risque court la conductrice si elle prend le volant le 18 juillet sans avoir payé les droits annuels ?'),
        [
          b('She risks a heavy fine for driving with an expired licence.', 'Elle risque une amende importante pour conduite avec un permis expiré.'),
          b('Nothing, her probationary licence stays valid until August 14.', 'Rien, son permis probatoire reste valable jusqu’au 14 août.'),
          b('She automatically receives her permanent licence free of charge.', 'Elle reçoit automatiquement son permis régulier gratuitement.'),
          b('She must retake the driving exam on July 14.', 'Elle doit repasser l’examen pratique le 14 juillet.'),
        ],
        {
          timer: 45,
          explain: b('The permit expires July 14; annual fees must be paid before that date, and driving expired "est passible d’une amende importante".', 'Le permis expire le 14 juillet ; rouler après sans avoir acquitté les droits expose à une amende importante.'),
        },
      ),
      doc(
        DOC_SYNDIC_CHARGES,
        b('Why must the tenant add 68,50 € to next month’s rent?', 'Pourquoi le locataire doit-il ajouter 68,50 € au loyer du mois prochain ?'),
        [
          b('Because the annual water-meter reading showed an unpaid balance of 68,50 € for the past year.', 'Parce que le relevé annuel des compteurs d’eau montre un solde de 68,50 € restant à sa charge.'),
          b('Because the landlord raised the monthly base rent permanently by 68,50 €.', 'Parce que le loyer de base augmente définitivement de 68,50 € chaque mois.'),
          b('Because he owes a late fine for last month’s rent.', 'Parce qu’il doit payer une amende de retard pour le mois passé.'),
          b('Because he is receiving a 68,50 € refund on next month’s bill.', 'Parce qu’il va recevoir un remboursement de 68,50 € le mois prochain.'),
        ],
        {
          timer: 45,
          explain: b('Annual water meter reading left a remaining balance ("solde complémentaire") of 68,50 € for the past year, added once to next month’s rent.', 'Le relevé annuel d’eau laisse un solde complémentaire de 68,50 € à ajouter au prochain loyer.'),
        },
      ),
      mc(
        P.read,
        [
          b('Check her bank account within 10 working days; no form or call is needed.', 'Attendre le virement sur son compte sous 10 jours ouvrables, sans rien envoyer.'),
          b('Call Revenu Québec to ask how much tax she still owes.', 'Appeler Revenu Québec pour demander combien elle doit encore payer.'),
          b('Mail a signed bank cheque before Friday.', 'Poster un chèque bancaire signé avant vendredi.'),
          b('Visit an office with two identity documents.', 'Aller dans un bureau avec deux pièces d’identité.'),
        ],
        {
          fr: 'En recevant DOC_REVENU_QC, quelle est la seule bonne réaction ?',
          explain: b('The notice grants a refund and explicitly says no extra steps are needed ("Aucune démarche supplémentaire n’est requise").', 'Un remboursement arrive automatiquement et aucune démarche n’est demandée.'),
        },
      ),
      dict(
        'Aucune démarche supplémentaire n’est nécessaire de votre part.',
        {
          voice: 'f',
          hint: b('Watch "démarche" and "supplémentaire" (two p’s, single l).', 'Attention à « démarche » et « supplémentaire ».'),
        },
      ),
      gap(
        P.completeText,
        'Votre remboursement arrivera par ___ bancaire. Pensez aussi à renouveler votre permis : conduire avec un titre ___ vous expose à une ___ .',
        [['virement'], ['expiré'], ['amende']],
        {
          choices: [
            ['virement', 'compteur', 'recours'],
            ['expiré', 'remboursé', 'imposé'],
            ['amende', 'cotisation', 'démarche'],
          ],
          explain: b('Virement bancaire (bank transfer), permis expiré (expired licence), une amende (a fine).', 'Virement bancaire, titre expiré, amende.'),
        },
      ),
      ord(
        P.order,
        'Aucune démarche n’est demandée pour recevoir ce remboursement.',
        {
          tr: b('No action is required to receive this refund.', 'Aucune démarche n’est demandée pour recevoir ce remboursement.'),
          extra: ['toujours'],
          explain: b('Negative subject (Aucune démarche) + n’est demandée + purpose (pour recevoir ce remboursement).', 'Sujet négatif « Aucune démarche » suivi directement de « n’est demandée » (sans « pas »).'),
        },
      ),
      conj(
        'transmettre',
        b('Present tense (sending official files or forms)', 'Présent (transmettre un document officiel)'),
        [
          ['je', 'transmets'],
          ['tu', 'transmets'],
          ['il / elle', 'transmet'],
          ['nous', 'transmettons'],
          ['vous', 'transmettez'],
          ['ils / elles', 'transmettent'],
        ],
        {
          given: [0, 3],
          explain: b('Conjugates like mettre: single t in singular (il transmet), double tt in plural (nous transmettons, vous transmettez).', 'Comme mettre : un seul t au singulier (il transmet) et deux t au pluriel (nous transmettons).'),
        },
      ),
      trap(
        b('Spot "Aucune démarche requise" vs "Passible d’une amende"', 'Comparez « Aucune démarche requise » et « Passible d’une amende »'),
        b(
          'In TEF reading, candidates sometimes panic whenever they see an official government header! Stop and read the action verb: **Aucune démarche n’est requise** means *sit back and do nothing*; **Acquittez les droits** or **Passible d’une amende** means *pay or act before the deadline*!',
          'Beaucoup de candidats s’inquiètent dès qu’ils voient une lettre des impôts ou de la SAAQ ! Regardez l’action réelle : **Aucune démarche n’est requise** veut dire *rien à faire*, tandis que **Acquittez les droits** ou **Passible d’une amende** exigent une *action rapide avant l’échéance* !',
        ),
      ),
    ],
    [
      b('"Aucune démarche n’est requise" means no action is needed (often on tax refund notices).', '« Aucune démarche n’est requise » signifie qu’il n’y a rien à faire (souvent sur un remboursement).'),
      b('"Acquittez les droits" means pay the official fee; "passible d’une amende" warns of a fine.', '« Acquittez les droits » demande de payer la taxe ; « passible d’une amende » avertit d’une sanction financière.'),
      b('In building letters, "régularisation des charges" settles the difference between estimates and actual meter usage.', 'En copropriété ou location, la « régularisation des charges » ajuste le montant annuel selon la consommation réelle.'),
      b('"Jours ouvrables" excludes Sundays and public holidays when counting bank transfer delays.', '« Jours ouvrables » désigne les jours travaillés (hors dimanche et jours fériés).'),
    ],
    [
      ['un avis de cotisation', b('a tax assessment notice', 'bilan annuel officiel des impôts')],
      ['acquitter les droits', b('to pay official fees', 'régler le tarif exigé')],
      ['passible d’une amende', b('subject to a fine', 'qui risque une amende')],
      ['une lettre recommandée', b('registered mail', 'courrier officiel remis contre signature')],
      ['un solde complémentaire', b('an additional balance owed', 'différence restante à payer')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-05-l5-devoir-note-tef', 'tef26-ce-05-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Official Letters', 'Devoir noté type TEF : courriers officiels'),
    b('Pass a timed TEF A2 assessment across town-hall, CPAM, parking permit, civic-exam, municipal tax, camp-registration, and immigration capstone letters.', 'Réussir un devoir noté chronométré type TEF sur courriers de mairie, CPAM, permis, convocation civique, taxes, camps et lettre de synthèse.'),
    [
      b('Solve 8 timed A2 administrative reading questions in 45 seconds each', 'Résoudre 8 questions chronométrées de niveau A2 en 45 secondes chacune'),
      b('Catch missing-match errors, 72-hour rescheduling rules, and priority resident dates', 'Repérer désaccords de noms, délais de 72 h et dates prioritaires pour les résidents'),
      b('Cross-check verified vs missing documents and strict portal rules in a capstone letter', 'Vérifier pièces validées contre pièce manquante et canal obligatoire dans une lettre de synthèse'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Administrative & Municipal Letters', 'Devoir noté type TEF : courriers administratifs et municipaux'),
        b(
          '**TEF A2 Assignment Rules**: Keep your focus on **Objet**, **why a file is accepted or blocked**, **how to reply (portal vs email vs in person)**, and **exact deadlines**. Zero penalty on the 2026 TEF CE: verify every line and answer every item!',
          '**Règles du devoir TEF A2** : concentrez-vous sur l’**Objet**, la **raison d’un blocage ou d’un accord**, le **mode de réponse exigé** et les **échéances précises**. Aucun point négatif au TEF CE 2026 : répondez à chaque question.',
        ),
      ),
      doc(
        {
          look: 'letter',
          title: b('Médiathèque municipale de Rennes - Renouvellement', 'Médiathèque municipale de Rennes - Renouvellement'),
          text: 'Objet : Fin de validité de votre carte d’abonné\n\nMonsieur,\nVotre carte d’accès à la médiathèque expire le 30 septembre.\nPour la prolonger gratuitement d’un an, présentez-vous à l’accueil muni d’un justificatif de domicile datant de moins de 3 mois.',
        },
        b('What must this library member bring to renew his card free of charge?', 'Que doit apporter cet abonné pour prolonger sa carte gratuitement ?'),
        [
          b('Proof of address dated less than 3 months ago, brought in person to the desk', 'Un justificatif de domicile de moins de 3 mois, en se présentant à l’accueil'),
          b('A cheque for the annual fee', 'Un chèque pour la cotisation annuelle'),
          b('An expired proof of address from two years ago', 'Un justificatif d’adresse vieux de deux ans'),
          b('He only needs to send an SMS to renew automatically', 'Un simple SMS suffit pour renouveler automatiquement'),
        ],
        {
          timer: 45,
          explain: b('Free renewal for one year requires visiting the reception desk ("à l’accueil") with proof of address under 3 months old.', 'Prolongation gratuite à l’accueil sur présentation d’un justificatif de domicile de moins de 3 mois.'),
        },
      ),
      doc(
        {
          look: 'letter',
          title: b('Assurance Maladie (CPAM) - Nantes', 'Assurance Maladie (CPAM) - Nantes'),
          text: 'Objet : Enregistrement de votre changement d’adresse\n\nMadame,\nNous avons bien enregistré votre déménagement à Nantes dans notre système.\nVotre nouvelle carte Vitale est en cours de fabrication et vous parviendra directement par voie postale d’ici trois semaines.',
        },
        b('According to this CPAM letter, how will the recipient get her new health card?', 'Selon ce courrier de la CPAM, comment la destinataire va-t-elle recevoir sa nouvelle carte Vitale ?'),
        [
          b('It will arrive by mail at her home within about three weeks.', 'Elle lui parviendra par la poste chez elle d’ici trois semaines.'),
          b('She must go to the Nantes office tomorrow to print it herself.', 'Elle doit passer au bureau de Nantes demain pour l’imprimer.'),
          b('Her change of address was rejected because a document is missing.', 'Son changement d’adresse a été refusé faute de justificatif.'),
          b('She must apply again online next month.', 'Elle doit refaire la demande en ligne le mois prochain.'),
        ],
        {
          timer: 45,
          explain: b('The address change is already recorded ("bien enregistré") and the card is being made and will arrive by mail ("par voie postale") within 3 weeks.', 'Le changement d’adresse est validé et la carte arrivera par courrier postal d’ici trois semaines.'),
        },
      ),
      doc(
        {
          look: 'letter',
          title: b('Ville de Montréal - Vignette de stationnement secteur 14', 'Ville de Montréal - Vignette de stationnement secteur 14'),
          text: 'Objet : Réexamen de votre demande de vignette\n\nBonjour,\nVotre demande de vignette de stationnement résident pour le secteur 14 n’a pas pu être acceptée : le nom inscrit sur votre bail diffère de celui figurant sur le certificat d’immatriculation du véhicule.\nPour débloquer votre dossier, fournissez une attestation signée du propriétaire confirmant que vous résidez bien à cette adresse.',
        },
        b('Why was this Montreal parking-permit request blocked?', 'Pourquoi cette demande de vignette de stationnement à Montréal est-elle bloquée ?'),
        [
          b('The name on the apartment lease does not match the name on the vehicle registration.', 'Le nom sur le bail ne correspond pas au nom figurant sur l’immatriculation du véhicule.'),
          b('Sector 14 no longer issues resident parking permits.', 'Le secteur 14 ne délivre plus de vignettes résidents.'),
          b('The driver forgot to pay the annual municipal fee.', 'Le conducteur a oublié de payer les frais annuels.'),
          b('The lease has already expired.', 'Le bail d’habitation est déjà expiré.'),
        ],
        {
          timer: 45,
          explain: b('"Le nom inscrit sur votre bail diffère de celui figurant sur le certificat d’immatriculation" explains the mismatch; a signed landlord attestation unblocks it.', 'Le nom sur le bail diffère de celui sur le certificat d’immatriculation ; une attestation signée du propriétaire permet le réexamen.'),
        },
      ),
      doc(
        {
          look: 'letter',
          title: b('Service d’intégration - Convocation à l’entretien civique', 'Service d’intégration - Convocation à l’entretien civique'),
          text: 'Objet : Entretien individuel de suivi\n\nMonsieur,\nVotre entretien aura lieu le lundi 8 juin à 10 h 30, salle 202.\nEn cas d’empêchement majeur justifié, vous devez prévenir notre service par courriel au moins 72 heures à l’avance ; sans préavis, votre dossier sera ajourné de trois mois.',
        },
        b('What happens if a candidate cannot attend on June 8 and notifies the office only two hours before?', 'Que se passe-t-il si un candidat empêché prévient le service seulement deux heures avant le 8 juin ?'),
        [
          b('His file will be deferred (postponed) by three months.', 'Son dossier sera ajourné de trois mois.'),
          b('His interview simply shifts to 2:00 p.m. the same day.', 'Son entretien est simplement déplacé à 14 h le même jour.'),
          b('Two hours’ notice by email is always enough.', 'Un préavis de deux heures par courriel suffit toujours.'),
          b('He receives a new appointment automatically for June 9.', 'Il obtient automatiquement un rendez-vous pour le 9 juin.'),
        ],
        {
          timer: 45,
          explain: b('Notice must arrive at least 72 hours (3 days) ahead by email; failing that ("sans préavis"), the file is adjourned 3 months ("ajourné de trois mois").', 'Il faut prévenir par courriel au moins 72 h à l’avance ; sinon, le dossier est ajourné de trois mois.'),
        },
      ),
      doc(
        {
          look: 'letter',
          title: b('Ville de Gatineau - Avis de taxe foncière', 'Ville de Gatineau - Avis de taxe foncière'),
          text: 'Objet : Rappel - Deuxième versement de taxe municipale\n\nMadame,\nLe deuxième versement de votre taxe foncière, d’un montant de 480,00 $, est exigible au plus tard le 1er juillet.\nPaiement accepté par virement bancaire en ligne ou par chèque libellé à l’ordre de la Ville.\nTout paiement tardif entraîne automatiquement des intérêts de 5 %.',
        },
        b('How should this homeowner avoid paying a 5 % interest charge on her property tax?', 'Comment cette propriétaire évite-t-elle la pénalité d’intérêts de 5 % sur sa taxe foncière ?'),
        [
          b('Pay 480,00 $ by online bank transfer or cheque on or before July 1.', 'Payer 480,00 $ par virement bancaire ou chèque au plus tard le 1er juillet.'),
          b('Wait for an automatic debit after July 1.', 'Attendre un prélèvement automatique après le 1er juillet.'),
          b('Send 5 % of 480,00 $ by July 1 and the rest in August.', 'Verser 5 % de la somme le 1er juillet et le reste en août.'),
          b('Pay in cash on July 5.', 'Payer en espèces le 5 juillet.'),
        ],
        {
          timer: 45,
          explain: b('480 $ is due ("exigible") no later than July 1 via online bank transfer or cheque; late payment triggers 5 % interest.', 'Les 480 $ sont exigibles au plus tard le 1er juillet par virement ou chèque, sous peine d’intérêts de 5 %.'),
        },
      ),
      doc(
        {
          look: 'notice',
          title: b('Ville d’Ottawa - Inscriptions aux camps de jour d’été', 'Ville d’Ottawa - Inscriptions aux camps de jour d’été'),
          text: 'CALENDRIER D’INSCRIPTION EN LIGNE\n• Résidents d’Ottawa : ouverture prioritaire dès le vendredi 10 avril à 9 h.\n• Non-résidents : ouverture à partir du vendredi 17 avril à 9 h, selon les places restantes.',
        },
        b('A family living outside Ottawa wants to register their daughter for summer camp. When can they apply?', 'Une famille habitant hors d’Ottawa veut inscrire sa fille au camp de jour. Quand peut-elle s’inscrire ?'),
        [
          b('Starting Friday April 17 at 9 a.m., if spaces are still left', 'À partir du vendredi 17 avril à 9 h, selon les places restantes'),
          b('On Friday April 10 at 9 a.m. along with city residents', 'Dès le vendredi 10 avril à 9 h en même temps que les résidents'),
          b('Never, non-residents are completely banned from city camps', 'Jamais, les non-résidents sont totalement exclus'),
          b('In person only starting April 11', 'En personne uniquement dès le 11 avril'),
        ],
        {
          timer: 45,
          explain: b('April 10 is priority opening for Ottawa residents; non-residents register starting April 17 at 9 a.m. based on remaining availability.', 'Le 10 avril est réservé aux résidents ; les non-résidents s’inscrivent dès le 17 avril à 9 h s’il reste des places.'),
        },
      ),
      gap(
        P.completeText,
        'Apportez un ___ de domicile récent. Votre carte vous ___ par courrier sous trois semaines. Enfin, ce versement est ___ le 1er juillet : tout règlement ___ entraîne 5 % d’intérêts.',
        [['justificatif'], ['parviendra'], ['exigible'], ['tardif']],
        {
          choices: [
            ['justificatif', 'entretien', 'versement'],
            ['parviendra', 'diffère', 'ajourne'],
            ['exigible', 'enregistré', 'postal'],
            ['tardif', 'gratuit', 'prioritaire'],
          ],
          explain: b('Justificatif (proof), parviendra (will reach you), exigible (due on), règlement tardif (late payment).', 'Justificatif de domicile, vous parviendra, versement exigible, règlement tardif.'),
        },
      ),
      ord(
        P.order,
        'Votre nouvelle carte vous parviendra par courrier dans trois semaines.',
        {
          tr: b('Your new card will reach you by mail in three weeks.', 'Votre nouvelle carte vous parviendra par courrier dans trois semaines.'),
          extra: ['jamais'],
          explain: b('Subject (Votre nouvelle carte) + pronoun + future verb (vous parviendra) + method (par courrier) + time (dans trois semaines).', 'Sujet + vous parviendra (futur de parvenir) + mode d’envoi + délai.'),
        },
      ),
      conj(
        'prévenir',
        b('Present tense (notifying an office in advance)', 'Présent (prévenir un service en cas d’absence)'),
        [
          ['je', 'préviens'],
          ['tu', 'préviens'],
          ['il / elle', 'prévient'],
          ['nous', 'prévenons'],
          ['vous', 'prévenez'],
          ['ils / elles', 'préviennent'],
        ],
        {
          given: [0, 3],
          explain: b('Prévenir follows venir: je préviens, il prévient, nous prévenons, ils préviennent.', 'Prévenir suit le modèle de venir : je préviens, nous prévenons, ils préviennent.'),
        },
      ),
      doc(
        {
          look: 'letter',
          title: b('Capstone: Direction de l’immigration / Ville - Suivi de dossier #2026-310', 'Synthèse : Direction de l’immigration / Ville - Suivi de dossier #2026-310'),
          text: 'Objet : Accusé de réception et demande de complément\n\nMadame,\nNous confirmons avoir bien reçu le 4 mai votre formulaire signé ainsi que votre attestation de travail actuelle.\n\nCependant, votre attestation d’assurance maladie fournie dans l’envoi était expirée depuis mars.\nPour finaliser l’étude de votre demande, merci de déposer une copie valide de votre attestation d’assurance maladie UNIQUEMENT via notre portail sécurisé dans un délai maximal de 15 jours à compter de la date de ce courrier (soit avant le 19 mai).\n\nAttention : aucun document envoyé par la poste ou remis en main propre ne sera traité. Une fois cette pièce validée, votre convocation finale vous sera adressée par courriel sous 10 jours ouvrables.',
        },
        b('Capstone decision: Which combination accurately states what is ALREADY valid, what is MISSING, and HOW to send it?', 'Synthèse : quelle option décrit exactement ce qui est DÉJÀ validé, ce qui MANQUE et COMMENT l’envoyer ?'),
        [
          b('Signed form and job letter are valid; a current health-insurance card must be uploaded via the secure portal before May 19 (no mail or drop-off).', 'Formulaire signé et attestation de travail sont valides ; une attestation d’assurance maladie valide doit être déposée sur le portail sécurisé avant le 19 mai (ni poste ni guichet).'),
          b('The job letter was expired; she must mail a new copy before May 19.', 'L’attestation de travail était expirée ; il faut l’envoyer par la poste avant le 19 mai.'),
          b('She must bring her health card in person to counter 4 within 10 working days.', 'Elle doit apporter sa carte d’assurance maladie en personne au guichet 4 sous 10 jours ouvrables.'),
          b('All three documents are complete and her final summons arrives tomorrow.', 'Les trois documents sont complets et sa convocation finale arrive demain.'),
        ],
        {
          timer: 55,
          explain: b('Signed form + employment certificate were received fine; ONLY the expired health-insurance certificate needs replacing, strictly via the secure portal before May 19 (mail and hand delivery are explicitly refused)!', 'Formulaire signé et attestation de travail sont reçus ; seule l’attestation d’assurance maladie expirée doit être renvoyée UNIQUEMENT par le portail sécurisé avant le 19 mai (poste et dépôt en main propre refusés).'),
        },
      ),
    ],
    [
      b('In official rejection or pause letters, isolate the ONE conflicting document (e.g. name mismatch on lease vs registration).', 'Dans un courrier de blocage, isolez la SEULE pièce en cause (ex. écart de nom entre bail et immatriculation).'),
      b('Watch rescheduling windows: "au moins 72 heures à l’avance" vs postponement penalties ("ajourné de trois mois").', 'Repérez les délais de préavis (« au moins 72 h à l’avance ») et la sanction en cas d’oubli (« ajourné de trois mois »).'),
      b('Notice delivery mode restrictions: "par voie postale" vs "UNIQUEMENT via notre portail sécurisé".', 'Contrôlez le canal imposé : « par voie postale » contre « UNIQUEMENT via notre portail sécurisé ».'),
      b('Track what is already accepted ("bien reçu / bien enregistré") separately from what still needs fixing ("Cependant…").', 'Séparez ce qui est déjà validé (« bien reçu / enregistré ») de ce qui reste à corriger après « Cependant… ».'),
    ],
    [
      ['parvenir à quelqu’un', b('to reach / be delivered to someone', 'arriver à destination chez quelqu’un')],
      ['ajourné', b('adjourned / deferred to a later date', 'reporté à une date plus lointaine')],
      ['exigible', b('due / payable by that date', 'qui doit obligatoirement être payé à cette date')],
      ['un accusé de réception', b('acknowledgement of receipt', 'confirmation officielle qu’un dossier a été reçu')],
      ['un préavis', b('advance notice', 'délai minimum pour prévenir à l’avance')],
    ],
  ),
];

export default lessons;
