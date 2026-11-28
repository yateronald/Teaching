import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, culture, dlg, doc, flash, gap, lesson, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French workplace chat and office emails move fast—and look very different from textbook dialogues. Practise reading team channels, CC lines, attachments, and schedule changes so you never miss a deadline, a room switch, or a polite expectation.',
    'Les fils de discussion et courriels professionnels vont vite et utilisent des codes bien précis. Entraînez-vous à lire messages d’équipe, personnes en copie, pièces jointes et changements d’horaire pour ne manquer aucune échéance.',
  ),
  outcomes: [
    b('Decode informal workplace chat shorthand like dispo, point hebdo, and je m’en occupe', 'Décoder les tournures rapides du chat d’équipe comme dispo ou je m’en occupe'),
    b('Identify who must act in a CC email and spot attachment cues like ci-joint', 'Repérer qui doit agir dans un courriel en copie et identifier les pièces jointes'),
    b('Distinguish postponed (reporté), moved earlier (avancé), and cancelled (annulé)', 'Distinguer reporté, avancé et annulé dans un changement de réunion'),
    b('Read out-of-office notices and delegate urgent tasks smoothly', 'Lire les messages d’absence et trouver le bon contact de relais'),
  ],
};

const TEAM_CHAT: Doc = {
  look: 'sms',
  title: b('Team channel – #projet-lyon', 'Fil d’équipe – #projet-lyon'),
  text: 'Chloé (09:04) : Bonjour à tous ! Petit changement : le point hebdo de lundi passe de 9 h 30 à 10 h 15 en salle Verrière. Dispo pour tout le monde ?\n\nKarim (09:07) : Top pour moi, merci Chloé ! Je réserve la salle.\n\nLéa (09:11) : OK à 10 h 15 ! Pour info, le client a envoyé ses retours ce matin. Je mets le PDF dans le dossier partagé avant midi.\n\nChloé (09:14) : Super, merci Léa. @Karim tu peux imprimer trois exemplaires pour lundi ?',
};

const EMAIL_CC: Doc = {
  look: 'email',
  title: b('Subject: Client quote approval', 'Objet : Validation devis client'),
  text: 'De : nora.benali@atelier-nord.fr\nÀ : thomas.martin@atelier-nord.fr\nCopie (CC) : marc.dubois@atelier-nord.fr\nObjet : Validation devis client – URGENT avant jeudi 16 h\n\nBonjour Thomas,\n\nTu trouveras ci-joint (PJ) la version finale du devis pour la mairie de Nantes. Merci de vérifier les tarifs de la page 2 et de me confirmer ton accord avant jeudi 16 h.\n\nMarc, en copie pour suivi uniquement : aucune action attendue de ta part pour l’instant.\n\nBien cordialement,\nNora',
};

const OOO_EMAIL: Doc = {
  look: 'email',
  title: b('Out-of-office & handover', 'Réponse automatique et relais'),
  text: 'Objet : Absence du bureau jusqu’au 19 mai\n\nBonjour,\n\nJe suis en congé du 12 au 19 mai inclus, avec un accès limité à mes courriels.\n\n• Pour toute question urgente sur le dossier Bretagne, merci de contacter Julien Moreau (j.moreau@atelier-nord.fr).\n• Note importante : la réunion budget prévue mercredi 14 mai est reportée au vendredi 23 mai à 11 h (et non annulée). Le point technique de mardi est quant à lui avancé à 8 h 30.\n\nMerci par avance et bonne semaine,\nCamille Laurent',
};

const C = 'rd-workplace-chat-emails';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['team-chat-and-quick-updates', 'fils-de-discussion-et-infos-rapides'],
    b('Team chat threads & quick updates', 'Fils d’équipe et infos rapides'),
    b('Catch meeting shifts, volunteers, and FYI updates in a busy workplace chat.', 'Repérer changements d’horaire, volontaires et infos pratiques dans un fil d’équipe.'),
    [
      b('Read workplace shortcuts like dispo, point hebdo, and pour info', 'Comprendre les raccourcis comme dispo, point hebdo et pour info'),
      b('Track who volunteered for each small task', 'Identifier qui s’occupe de chaque tâche dans la discussion'),
      b('Separate pure FYI messages from direct requests', 'Distinguer une simple information d’une demande directe'),
    ],
    13,
    [
      card(
        b('French office chat shorthand', 'Les raccourcis du chat au bureau'),
        b(
          'On Slack or Teams in France, colleagues shorten everyday words without dropping warmth: **dispo** = *disponible* (available), **le point hebdo** = *le point hebdomadaire* (weekly catch-up), **top** = great, **pour info** = FYI, and **un dossier partagé** = shared drive.',
          'Sur Slack ou Teams, les collègues abrègent souvent les mots tout en restant chaleureux : **dispo** = *disponible*, **le point hebdo** = *la réunion hebdomadaire*, **top** = parfait, **pour info** = pour information, et **un dossier partagé** = espace commun en ligne.',
        ),
        {
          ex: [
            ['Tu es dispo à dix heures quinze ?', 'Are you free at 10:15?'],
            ['Pour info, le fichier est dans le dossier partagé.', 'FYI, the file is in the shared folder.'],
            ['Je m’occupe de réserver la salle.', 'I am taking care of booking the room.'],
          ],
        },
      ),
      flash(
        b('Team channel phrases', 'Expressions du fil d’équipe'),
        [
          ['le point hebdo', b('weekly check-in / stand-up', 'réunion rapide de la semaine')],
          ['dispo', b('available (short for disponible)', 'libre à ce moment-là')],
          ['pour info', b('FYI / for your information', 'à titre purement informatif')],
          ['les retours', b('feedback / comments', 'avis ou remarques du client')],
          ['un exemplaire', b('a copy (printed or digital)', 'une copie d’un document')],
        ],
      ),
      doc(
        TEAM_CHAT,
        b('What has changed about Monday’s weekly check-in?', 'Qu’est-ce qui change pour le point hebdo de lundi ?'),
        [
          b('It moves 45 minutes later, to 10:15, in Salle Verrière.', 'Il est décalé de 45 minutes à 10 h 15 en salle Verrière.'),
          b('It is cancelled because the client has not replied.', 'Il est annulé faute de réponse du client.'),
          b('It starts earlier, at 9:00, in the shared folder.', 'Il commence plus tôt, à 9 h 00, en ligne.'),
          b('Only Léa and Karim need to attend on Monday.', 'Seuls Léa et Karim doivent y assister lundi.'),
        ],
        {
          explain: b('Chloé writes: « passe de 9 h 30 à 10 h 15 en salle Verrière ».', 'Chloé indique que le point passe de 9 h 30 à 10 h 15 en salle Verrière.'),
        },
      ),
      doc(
        TEAM_CHAT,
        b('What does Chloé ask Karim to do at the end of the thread?', 'Que demande Chloé à Karim à la fin du fil ?'),
        [
          b('Print three copies of the document for Monday.', 'Imprimer trois exemplaires du document pour lundi.'),
          b('Send the PDF to the client before noon.', 'Envoyer le PDF au client avant midi.'),
          b('Cancel the booking for Salle Verrière.', 'Annuler la réservation de la salle Verrière.'),
          b('Move the meeting back to 9:30.', 'Remettre la réunion à 9 h 30.'),
        ],
        {
          explain: b('« @Karim tu peux imprimer trois exemplaires pour lundi ? » is a direct task request.', '« @Karim tu peux imprimer trois exemplaires pour lundi ? » est une demande précise.'),
        },
      ),
      sort(
        b('Sort each line from the chat: Action / task or Schedule / FYI?', 'Classez chaque élément du fil : action à faire ou info / horaire ?'),
        [b('Action / task', 'Action à faire'), b('Schedule / FYI', 'Horaire ou simple info')],
        [
          ['Réserver la salle', 0],
          ['Mettre le PDF dans le dossier partagé', 0],
          ['Imprimer trois exemplaires', 0],
          ['Le point passe à 10 h 15', 1],
          ['Le client a envoyé ses retours', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['petit changement', b('quick schedule update', 'légère modification')],
          ['avant midi', b('before 12:00 p.m.', 'avant douze heures')],
          ['top pour moi', b('works great for me', 'cela me convient parfaitement')],
          ['imprimer', b('to print', 'sortir sur papier')],
        ],
      ),
      gap(
        P.complete,
        'Pour ___, le dossier est prêt ; tu es ___ à 10 h 15 pour le point hebdo ?',
        [['info'], ['dispo']],
        {
          choices: [
            ['info', 'exemplaire', 'client'],
            ['dispo', 'imprimé', 'tard'],
          ],
          explain: b('« Pour info » = FYI, and « tu es dispo » = are you free.', '« Pour info » introduit une information et « tu es dispo » demande la disponibilité.'),
        },
      ),
      ord(
        P.order,
        'Je mets le fichier dans le dossier partagé avant midi.',
        {
          tr: 'I am putting the file in the shared folder before noon.',
          extra: ['imprimé'],
          explain: b('Je mets + le fichier + dans le dossier partagé + avant midi.', 'Je mets + le fichier + dans le dossier partagé + avant midi.'),
        },
      ),
    ],
    [
      b('dispo = disponible; point hebdo = weekly check-in; pour info = FYI.', 'dispo = disponible ; point hebdo = réunion hebdomadaire ; pour info = information.'),
      b('@Name + « tu peux… ? » signals a direct task even in casual chat.', '@Prénom + « tu peux… ? » signale une tâche précise.'),
      b('Always check time shifts (passe de X à Y) and room names carefully.', 'Vérifiez toujours les glissements d’horaire (passe de X à Y) et le nom de la salle.'),
    ],
    [
      ['dispo', b('available', 'libre pour une réunion')],
      ['le point hebdo', b('weekly check-in', 'réunion courte de suivi')],
      ['pour info', b('for your information', 'à titre informatif')],
      ['un exemplaire', b('a copy', 'un document imprimé')],
    ],
  ),

  lesson(
    C,
    2,
    ['work-emails-cc-and-deadlines', 'courriels-copie-et-echeances'],
    b('Work emails, CC & deadlines', 'Courriels professionnels, copie et échéances'),
    b('Identify the main recipient, CC observers, attachments, and hard deadlines in French emails.', 'Repérer destinataire principal, copie, pièces jointes et échéances dans un courriel pro.'),
    [
      b('Tell apart À (To) and Copie / CC responsibilities', 'Distinguer le rôle du champ À et du champ Copie (CC)'),
      b('Recognise attachment cues: ci-joint and PJ', 'Reconnaître les mentions de pièce jointe : ci-joint et PJ'),
      b('Read polite French email sign-offs and urgency markers', 'Lire les formules de politesse et marques d’urgence'),
    ],
    13,
    [
      card(
        b('Anatomy of a French work email', 'Lire un courriel professionnel français'),
        b(
          'Before replying to a French office email, scan four lines: **Objet** (subject & deadline), **À** (who must reply), **Copie / CC** (who only reads for tracking: *pour suivi*), and **ci-joint / PJ** (*pièce jointe*, attachment).',
          'Avant de répondre à un courriel professionnel, lisez quatre repères : **Objet** (sujet et urgence), **À** (personne qui doit agir), **Copie / CC** (personne informée *pour suivi*), et **ci-joint / PJ** (*pièce jointe*).',
        ),
        {
          ex: [
            ['Vous trouverez ci-joint le devis mis à jour.', 'Please find attached the updated quote.'],
            ['Je vous mets en copie pour suivi.', 'I am copying you in to keep you in the loop.'],
            ['Merci de votre retour avant jeudi seize heures.', 'Thank you for getting back to me before Thursday 4 p.m.'],
          ],
        },
      ),
      culture(
        b('Warmth + formality in French emails', 'Chaleur et politesse à la française'),
        b(
          'Even urgent internal emails open with **Bonjour [Prénom],** and close with **Bien cordialement,** (warmly / best regards) or **Cordialement,**. Saying **Merci de vérifier…** sounds polite and normal—not rude!',
          'Même dans un message interne urgent, on commence par **Bonjour [Prénom],** et on termine par **Bien cordialement,** ou **Cordialement,**. La formule **Merci de vérifier…** est polie et courante au bureau.',
        ),
      ),
      doc(
        EMAIL_CC,
        b('Who needs to verify page 2 and confirm approval?', 'Qui doit vérifier la page 2 et confirmer son accord ?'),
        [
          b('Thomas Martin, before Thursday at 16:00', 'Thomas Martin, avant jeudi 16 h'),
          b('Marc Dubois, before noon today', 'Marc Dubois, avant midi aujourd’hui'),
          b('Nora Benali, after Thursday at 16:00', 'Nora Benali, après jeudi 16 h'),
          b('Both Thomas and Marc must sign page 2', 'Thomas et Marc doivent tous deux signer la page 2'),
        ],
        {
          explain: b('Thomas is in the À field and asked directly; Marc is explicitly told no action is expected yet.', 'Thomas est destinataire direct dans À ; Marc est seulement en copie pour suivi.'),
        },
      ),
      doc(
        EMAIL_CC,
        b('What does « PJ » stand for in Nora’s email?', 'Que signifie « PJ » dans le courriel de Nora ?'),
        [
          b('Pièce jointe (attached file)', 'Pièce jointe (fichier attaché au courriel)'),
          b('Projet juridique (legal project)', 'Projet juridique (dossier de la mairie)'),
          b('Pour jeudi (for Thursday)', 'Pour jeudi (délai du client)'),
          b('Page jointe (missing page)', 'Page jointe (feuille à imprimer)'),
        ],
        {
          explain: b('Ci-joint (PJ) always introduces a file attached to the email—here, the final quote.', 'Ci-joint (PJ) annonce toujours une pièce jointe : ici la version finale du devis.'),
        },
      ),
      flash(
        b('Email office keywords', 'Mots clés des courriels'),
        [
          ['l’objet (m.)', b('subject line', 'titre du courriel')],
          ['ci-joint / PJ', b('attached / attachment', 'fichier joint au message')],
          ['un devis', b('a price quote / estimate', 'document donnant un prix')],
          ['pour suivi', b('for tracking / to stay informed', 'pour suivre l’avancement sans agir')],
          ['un retour', b('a reply / feedback', 'une réponse de votre part')],
        ],
      ),
      pairs(
        P.match,
        [
          ['confirmer ton accord', b('confirm your approval', 'donner ton feu vert')],
          ['en copie', b('copied in (CC)', 'ajouté pour information')],
          ['aucune action attendue', b('no action required', 'rien à faire pour l’instant')],
          ['bien cordialement', b('kind regards', 'formule de fin polie')],
        ],
      ),
      gap(
        P.complete,
        'Tu trouveras ___ le devis ; merci de me faire un ___ avant demain.',
        [['ci-joint'], ['retour']],
        {
          choices: [
            ['ci-joint', 'en copie', 'cordialement'],
            ['retour', 'suivi', 'objet'],
          ],
          explain: b('« Tu trouveras ci-joint… » = attached; « faire un retour » = give a reply.', '« Tu trouveras ci-joint… » annonce la pièce jointe ; « faire un retour » demande une réponse.'),
        },
      ),
      dlg(
        b('Checking a deadline by desk chat', 'Vérifier une échéance avec un collègue'),
        b('Thomas checks Nora’s email deadline with Marc.', 'Thomas vérifie avec Marc l’échéance du courriel de Nora.'),
        [['Marc', 'm'], ['Thomas', 'm2']],
        [
          [0, 'Tu as vu le mail de Nora sur le devis de Nantes ?', 'Did you see Nora’s email about the Nantes quote?'],
          [1, {
            options: [
              'Oui, je regarde la pièce jointe et je lui réponds avant jeudi 16 h.',
              'Oui, mais c’est à toi d’agir en copie.',
              'Non, aucune action n’est attendue de ma part.',
            ],
            explain: b('Thomas is the main recipient and must check the attachment before Thursday 4 p.m.', 'Thomas est le destinataire principal et doit vérifier la pièce jointe avant jeudi 16 h.'),
          }],
          [0, 'Parfait ! Moi je suis juste en copie pour suivi, donc je te laisse valider les tarifs.', 'Perfect! I’m just CC’d for tracking, so I’ll let you approve the rates.'],
          [1, 'Ça marche, je t’envoie une note dès que c’est bon !', 'Sounds good, I’ll send you a quick note once it’s done!'],
        ],
      ),
    ],
    [
      b('À = direct recipient; en copie (CC) + pour suivi = read-only loop.', 'À = destinataire direct ; en copie (CC) + pour suivi = simple information.'),
      b('ci-joint / PJ = attached file; un devis = price quote.', 'ci-joint / PJ = fichier attaché ; un devis = estimation chiffrée.'),
      b('Merci de votre retour + Bien cordialement is standard polite French email tone.', 'Merci de votre retour + Bien cordialement est la norme polie au travail.'),
    ],
    [
      ['ci-joint / PJ', b('attached / attachment', 'fichier joint au courriel')],
      ['un devis', b('a quote', 'proposition de prix')],
      ['pour suivi', b('for tracking (FYI)', 'pour suivre sans intervenir')],
      ['un retour', b('a reply / feedback', 'une réponse attendue')],
    ],
  ),

  lesson(
    C,
    3,
    ['schedule-changes-and-handovers', 'changements-d-horaire-et-relais'],
    b('Schedule changes & handovers', 'Changements d’horaire et relais'),
    b('Catch out-of-office dates, handover contacts, and whether a meeting is moved earlier or postponed.', 'Repérer les dates de congé, le collègue de relais et les reports ou avances de réunion.'),
    [
      b('Avoid the false-friend trap between reporté, avancé, and annulé', 'Éviter la confusion entre reporté, avancé et annulé'),
      b('Read inclusive absence dates like du 12 au 19 mai inclus', 'Lire les dates de congé inclusives comme du 12 au 19 mai inclus'),
      b('Write a concise team reply confirming an updated meeting or file', 'Rédiger une réponse concise pour confirmer un nouvel horaire ou document'),
    ],
    13,
    [
      trap(
        b('Reporté does NOT mean reported!', 'Attention au faux ami « reporté » !'),
        b(
          'In French office messages, **reporté** means **postponed / moved to a later date**—never “reported” or “cancelled”! Contrast three key verbs: **avancé** (moved earlier), **reporté** (moved later), and **annulé** (cancelled completely).',
          'Dans les courriels, **reporté** veut dire **déplacé à une date ultérieure**, jamais annulé ! Retenez le trio clé : **avancé** (plus tôt), **reporté** (plus tard) et **annulé** (supprimé).',
        ),
        {
          ex: [
            ['La réunion est reportée au vendredi vingt-trois mai.', 'The meeting is postponed to Friday May 23.'],
            ['Le point technique est avancé à huit heures trente.', 'The tech briefing is moved earlier to 8:30.'],
            ['L’atelier de jeudi est annulé.', 'Thursday’s workshop is cancelled.'],
          ],
        },
      ),
      doc(
        OOO_EMAIL,
        b('Who should you contact for an urgent issue on the Bretagne file while Camille is away?', 'Qui faut-il contacter pour une urgence sur le dossier Bretagne pendant l’absence de Camille ?'),
        [
          b('Julien Moreau by email', 'Julien Moreau par courriel'),
          b('Camille Laurent on May 14', 'Camille Laurent le 14 mai'),
          b('Nobody until May 23', 'Personne avant le 23 mai'),
          b('Nora Benali at the Nantes office', 'Nora Benali au bureau de Nantes'),
        ],
        {
          explain: b('Camille designates Julien Moreau for urgent questions on the Bretagne file.', 'Camille indique de contacter Julien Moreau pour toute urgence sur le dossier Bretagne.'),
        },
      ),
      doc(
        OOO_EMAIL,
        b('What happened to the budget meeting originally set for Wednesday May 14?', 'Qu’est-il arrivé à la réunion budget prévue le mercredi 14 mai ?'),
        [
          b('It is postponed to Friday May 23 at 11:00.', 'Elle est reportée au vendredi 23 mai à 11 h.'),
          b('It is cancelled for the rest of May.', 'Elle est annulée pour tout le mois de mai.'),
          b('It was moved earlier to Tuesday at 8:30.', 'Elle a été avancée au mardi à 8 h 30.'),
          b('It still takes place on Wednesday May 14.', 'Elle a toujours lieu mercredi 14 mai.'),
        ],
        {
          explain: b('« Reportée au vendredi 23 mai à 11 h (et non annulée) » clearly moves it to a later date.', '« Reportée au vendredi 23 mai à 11 h (et non annulée) » indique un déplacement à une date ultérieure.'),
        },
      ),
      sort(
        b('Sort each meeting update into the right outcome.', 'Classez chaque annonce selon son effet sur l’horaire.'),
        [b('Moved earlier (Avancé)', 'Avancé (plus tôt)'), b('Moved later (Reporté)', 'Reporté (plus tard)'), b('Cancelled (Annulé)', 'Annulé (supprimé)')],
        [
          ['Le point de 10 h passe à 8 h 30', 0],
          ['La réunion de mardi est avancée à lundi', 0],
          ['Le comité du 14 est reporté au 23', 1],
          ['La séance est décalée à demain', 1],
          ['L’atelier est annulé cette semaine', 2],
        ],
      ),
      pairs(
        P.match,
        [
          ['en congé', b('on leave / vacation', 'en vacances')],
          ['jusqu’au 19 inclus', b('through the 19th inclusive', 'le 19 compris')],
          ['en cas d’urgence', b('in case of emergency', 'si c’est très urgent')],
          ['quant à lui', b('as for it / meanwhile', 'de son côté')],
        ],
      ),
      gap(
        P.complete,
        'Je suis en ___ cette semaine ; la réunion est ___ à lundi prochain.',
        [['congé'], ['reportée']],
        {
          choices: [
            ['congé', 'copie', 'dossier'],
            ['reportée', 'avancé', 'inclus'],
          ],
          explain: b('On leave = en congé; postponed = reportée (feminine to match la réunion).', 'En congé = absent pour vacances ; reportée s’accorde au féminin avec la réunion.'),
        },
      ),
      ord(
        P.order,
        'En cas d’urgence merci de contacter mon collègue Julien.',
        {
          tr: 'In case of emergency please contact my colleague Julien.',
          extra: ['annulé'],
          explain: b('En cas d’urgence + merci de contacter + mon collègue Julien.', 'En cas d’urgence + merci de contacter + mon collègue Julien.'),
        },
      ),
      write(
        b('Confirm a schedule change by email', 'Confirmez un changement d’horaire par courriel'),
        b('Write a short polite email reply (25–45 words) confirming you saw a meeting was postponed, noting the new day and time, and saying you attach the updated file.', 'Écrivez une réponse courte et polie (25 à 45 mots) confirmant que la réunion est bien reportée, en rappelant le nouvel horaire et en joignant le fichier mis à jour.'),
        25,
        45,
        [
          b('Open with a polite French greeting', 'Commencer par une salutation polie'),
          b('Mention the postponed meeting and new time', 'Citer la réunion reportée et le nouvel horaire'),
          b('Mention the attached file and sign off politely', 'Signaler la pièce jointe et conclure poliment'),
        ],
        'Bonjour Nora, merci pour l’info ! J’ai bien noté que la réunion est reportée à vendredi 11 h. Tu trouveras ci-joint le fichier mis à jour pour notre point. Bien cordialement, Thomas',
      ),
    ],
    [
      b('reporté = postponed; avancé = moved earlier; annulé = cancelled.', 'reporté = déplacé plus tard ; avancé = plus tôt ; annulé = supprimé.'),
      b('du 12 au 19 inclus means the person returns on the 20th.', 'du 12 au 19 inclus signifie que la personne reprend le 20.'),
      b('Look for « en cas d’urgence, merci de contacter… » for the backup person.', 'Repérez « en cas d’urgence, merci de contacter… » pour le collègue de relais.'),
    ],
    [
      ['reporté', b('postponed', 'déplacé à une date ultérieure')],
      ['avancé', b('moved earlier', 'déplacé plus tôt')],
      ['en congé', b('on leave', 'absent en vacances')],
      ['inclus', b('inclusive / included', 'compris dans la période')],
    ],
  ),
];

export default lessons;
