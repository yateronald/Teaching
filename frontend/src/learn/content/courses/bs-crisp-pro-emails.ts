import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Modern French business emails no longer need stiff nineteenth-century prose, yet sloppy messages still undermine credibility. Learn how to write sharp subject lines, structure clear requests with realistic deadlines, send courteous reminders, and choose the exact right sign-off.',
    'Les courriels professionnels en français ont laissé de côté les formules figées d’autrefois, mais la clarté et le ton restent décisifs. Apprenez à rédiger des objets précis, structurer vos demandes avec des échéances nettes, relancer avec tact et choisir la bonne formule finale.',
  ),
  outcomes: [
    b('Craft specific, scannable email subject lines and crisp openings', 'Rédiger des objets de courriel précis et des introductions directes'),
    b('Frame requests and deadlines clearly using the polite conditional', 'Formuler des demandes structurées et des délais grâce au conditionnel poli'),
    b('Send diplomatic follow-up reminders without sounding impatient', 'Relancer un interlocuteur avec tact sans paraître impatient'),
    b('Calibrate closings from casual « Cordialement » to warmer « Bien à vous »', 'Dosage juste des salutations finales selon la relation professionnelle'),
  ],
};

const C = 'bs-crisp-pro-emails';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['emails-subject-lines-structure', 'objets-precis-et-structure'],
    b('Sharp subject lines & clear structure', 'Objets précis et courriels bien structurés'),
    b('Make every business email easy to scan from the subject line to the attachment note.', 'Rendre chaque courriel lisible dès l’objet jusqu’à l’annonce de la pièce jointe.'),
    [
      b('Write action-oriented subject lines in French', 'Rédiger un objet clair indiquant le thème et l’action'),
      b('Replace dated clichés with crisp modern openings', 'Remplacer les formules lourdes par des entrées en matière fluides'),
      b('Reference attachments cleanly using « ci-joint » or « en pièce jointe »', 'Annoncer une pièce jointe de façon naturelle'),
    ],
    13,
    [
      card(
        b('Anatomy of a crisp French email', 'Anatomie d’un courriel efficace'),
        b(
          'A busy colleague decides in three seconds whether to read carefully. Put the topic and expected action right in **l’objet** (*Objet : Budget Q3 — validation avant vendredi*), greet cleanly (**Bonjour Madame Martin,**), and state the purpose in sentence one (**Je vous écris au sujet de…** or **Comme convenu…**).',
          'Votre lecteur juge votre message en trois secondes. Indiquez sujet et action dès **l’objet** (*Objet : Budget T3 — validation souhaitée avant vendredi*), saluez simplement (**Bonjour Madame Martin,**) et annoncez votre but dès la première phrase (**Je vous écris au sujet de…** ou **Comme convenu…**).',
        ),
        {
          table: {
            head: [b('Part', 'Partie'), b('Natural example', 'Exemple naturel'), b('Purpose', 'Rôle')],
            rows: [
              [b('Subject', 'Objet'), 'Devis site web — retour pour mardi', b('Topic + action', 'Thème + action')],
              [b('Opening', 'Ouverture'), 'Comme convenu lors de notre appel…', b('Link to context', 'Rappel du contexte')],
              [b('Attachment', 'Pièce jointe'), 'Vous trouverez ci-joint le rapport.', b('Point to file', 'Signaler le fichier')],
              [b('Closing thanks', 'Remerciement'), 'Je vous remercie par avance.', b('Thank ahead', 'Remercier poliment')],
            ],
          },
          ex: [
            ['Vous trouverez en pièce jointe le compte rendu de la réunion de ce matin.', 'Please find attached the minutes of this morning’s meeting.'],
            ['Suite à notre échange d’hier, voici les deux options retenues.', 'Following our conversation yesterday, here are the two selected options.'],
          ],
        },
      ),
      tip(
        b('Drop dusty nineteenth-century openers', 'Abandonnez les formules poussiéreuses'),
        b(
          'Skip heavy phrases like *« J’ai l’honneur de porter à votre connaissance… »* or *« Suite à notre entretien téléphonique de ce jour… »*. Modern French teams prefer direct clarity: **« Comme convenu ce matin, voici… »** or **« Je me permets de vous écrire au sujet de… »**',
          'Oubliez les tournures figées comme *« J’ai l’honneur de porter à votre connaissance… »* ou *« De ce jour… »*. Aujourd’hui, on privilégie la fluidité : **« Comme convenu ce matin, voici… »** ou **« Je me permets de vous écrire au sujet de… »**',
        ),
      ),
      flash(
        b('Email building blocks', 'Éléments du courriel'),
        [
          ['l’objet du courriel', b('the email subject line', 'titre résumé du message')],
          ['en pièce jointe', b('attached (to the email)', 'fichier ajouté au message')],
          ['comme convenu', b('as agreed', 'selon ce qui a été décidé')],
          ['faire le point sur', b('to review / catch up on', 'examiner la situation')],
          ['d’ici vendredi', b('by Friday', 'au plus tard vendredi')],
        ],
      ),
      mc(
        P.best,
        [
          'Objet : Budget T3 révisé — validation souhaitée avant vendredi',
          'Objet : Bonjour urgent lisez vite',
          'Objet : Document important',
          'Objet : Question',
        ],
        {
          fr: 'Vous envoyez un budget modifié à valider avant la fin de la semaine :',
          explain: b('A sharp subject line names the document, its status, and the deadline.', 'Un bon objet précise le document, l’action attendue et l’échéance.'),
        },
      ),
      doc(
        {
          look: 'email',
          title: b('Courriel interne — Projet Lyon', 'Courriel interne — Projet Lyon'),
          text: 'Objet : Contrat fournisseur — deux points à valider d’ici jeudi\n\nBonjour Claire,\n\nComme convenu lors de la réunion d’hier, vous trouverez en pièce jointe la version révisée du contrat.\n\nAvant de l’envoyer au client, pourriez-vous vérifier l’annexe B et les délais de livraison ?\n\nMerci par avance pour votre retour,\n\nJulien',
        },
        b('What does Julien want Claire to check before sending the contract?', 'Que demande Julien à Claire de vérifier avant l’envoi ?'),
        [
          b('Appendix B and the delivery timelines', 'L’annexe B et les délais de livraison'),
          b('The client’s phone number', 'Le numéro de téléphone du client'),
          b('The hotel invoice', 'La facture d’hôtel'),
          b('Only the subject line', 'Uniquement l’objet du courriel'),
        ],
        {
          explain: b('Julien asks Claire to verify l’annexe B et les délais de livraison.', 'Julien demande de vérifier l’annexe B et les délais de livraison.'),
        },
      ),
      gap(
        P.complete,
        'Comme ___, vous trouverez en pièce ___ la version définitive du calendrier.',
        [['convenu'], ['jointe']],
        {
          choices: [
            ['convenu', 'écrit', 'cherché'],
            ['jointe', 'courte', 'proche'],
          ],
          explain: b('Comme convenu = as agreed; en pièce jointe = attached (feminine agreement on jointe).', 'Comme convenu et en pièce jointe (féminin) sont des formules figées.'),
        },
      ),
      ord(
        P.order,
        'Vous trouverez ci-joint le compte rendu de notre réunion.',
        {
          tr: 'Please find attached the minutes of our meeting.',
          extra: ['ci-après', 'sans'],
          explain: b('Note that ci-joint stays invariable before a noun with an article.', 'Devant un nom précédé d’un article, ci-joint reste invariable.'),
        },
      ),
      pairs(
        P.match,
        [
          ['comme convenu', b('as agreed', 'selon l’accord pris')],
          ['ci-joint', b('attached', 'ajouté au courriel')],
          ['faire le point', b('to review / take stock', 'examiner l’avancement')],
          ['d’ici lundi', b('by Monday', 'au plus tard lundi')],
          ['en attente de votre retour', b('awaiting your reply', 'dans l’attente de votre réponse')],
        ],
      ),
      sort(
        b('Sort into Crisp modern French or Overly heavy clichés.', 'Classez : français moderne et clair ou formule lourde et datée.'),
        [b('Crisp modern French', 'Moderne et efficace'), b('Heavy / dated cliché', 'Lourd et daté')],
        [
          ['Comme convenu lors de notre appel…', 0],
          ['J’ai l’honneur de porter à votre connaissance…', 1],
          ['Vous trouverez en pièce jointe…', 0],
          ['Je reste dans l’attente de vous lire très prochainement sous peu…', 1],
          ['Pourriez-vous me confirmer votre accord ?', 0],
          ['Veuillez agréer l’assurance de ma considération distinguée.', 1],
        ],
      ),
    ],
    [
      b('Put topic + action + deadline right inside « Objet : ».', 'Indiquez thème, action et date dès la ligne « Objet : ».'),
      b('Remember spelling: « en pièce jointe » (feminine) vs invariable « ci-joint le document ».', 'Orthographe : « en pièce jointe », mais « ci-joint le document » (invariable devant article).'),
      b('Open directly with « Comme convenu… » or « Suite à notre échange… ».', 'Allez droit au but avec « Comme convenu… » ou « Suite à notre échange… ».'),
    ],
    [
      ['l’objet', b('subject line', 'titre du courriel')],
      ['ci-joint', b('enclosed / attached', 'joint au message')],
      ['comme convenu', b('as agreed', 'selon ce qui a été décidé')],
      ['le compte rendu', b('meeting minutes / summary', 'résumé écrit d’une réunion')],
      ['d’ici (+ jour)', b('by (+ day)', 'avant ou au plus tard ce jour-là')],
    ],
  ),

  lesson(
    C,
    2,
    ['emails-requests-deadlines', 'demandes-claires-et-echeances'],
    b('Making requests & setting deadlines', 'Formuler une demande claire et poser une échéance'),
    b('Ask for decisions cleanly with bullet points, reasons, and realistic deadlines.', 'Structurer une demande avec arguments, puces et échéances précises.'),
    [
      b('Soften requests using the conditional of pouvoir and souhaiter', 'Adoucir vos demandes grâce au conditionnel de pouvoir et souhaiter'),
      b('Explain why a deadline matters using afin de or pour que', 'Justifier une échéance avec afin de ou pour que'),
      b('Present two options or questions cleanly for fast replies', 'Présenter des questions claires pour obtenir une réponse rapide'),
    ],
    13,
    [
      card(
        b('Actionable requests without tension', 'Demander sans brusquer'),
        b(
          'To get a fast answer without sounding bossy, explain the goal first, then ask precisely: **Afin de boucler le planning à temps, pourriez-vous me confirmer votre validation sur ces deux points d’ici mercredi 17 h ?** Using bullet points makes replies twice as fast.',
          'Pour obtenir une réponse rapide sans ton sec, donnez d’abord la raison puis posez la demande : **Afin de boucler le planning à temps, pourriez-vous me confirmer votre validation sur ces deux points d’ici mercredi 17 h ?** Les puces facilitent beaucoup la lecture.',
        ),
        {
          ex: [
            ['Je souhaiterais obtenir votre avis sur la nouvelle maquette avant jeudi midi.', 'I would like to get your feedback on the new mockup before Thursday noon.'],
            ['Merci de bien vouloir nous indiquer vos disponibilités pour la semaine prochaine.', 'Please let us know your availability for next week.'],
          ],
        },
      ),
      culture(
        b('Polite conditional vs bare imperative', 'Conditionnel poli contre impératif sec'),
        b(
          'In French workplaces, writing *« Envoyez-moi le fichier avant 15 h »* reads as harsh—even from a manager. Wrap directives in **Pourriez-vous… ?**, **Auriez-vous la possibilité de… ?**, or **Merci de bien vouloir…** so the tone stays respectful and collaborative.',
          'En français professionnel, *« Envoyez-moi le fichier avant 15 h »* paraît brutal, même de la part d’un responsable. Préférez **Pourriez-vous… ?**, **Auriez-vous la possibilité de… ?** ou **Merci de bien vouloir…** pour préserver la coopération.',
        ),
      ),
      flash(
        b('Request & deadline verbs', 'Demandes et délais'),
        [
          ['une échéance', b('a deadline', 'date limite')],
          ['valider un document', b('to approve / sign off on a document', 'donner son accord final')],
          ['solliciter un avis', b('to ask for feedback', 'demander une opinion')],
          ['sous réserve de', b('subject to', 'à condition de')],
          ['dans les meilleurs délais', b('as soon as possible (polite)', 'rapidement et courtoisement')],
        ],
      ),
      mc(
        P.best,
        [
          'Pourriez-vous me faire part de vos retours d’ici mercredi 17 h afin que nous puissions finaliser l’envoi ?',
          'Répondez vite à ce mail maintenant.',
          'J’exige vos retours mercredi ou j’annule tout.',
          'Peut-être un jour vous répondrez si vous voulez.',
        ],
        {
          fr: 'Vous demandez une relecture à un collègue pour boucler un dossier :',
          explain: b('Pourriez-vous + afin que explains the reason and sets a clear deadline politely.', 'Pourriez-vous + afin que associe courtoisie, justification et échéance nette.'),
        },
      ),
      conj(
        'pouvoir',
        b('conditional present', 'conditionnel présent'),
        [
          ['je', 'pourrais'],
          ['tu', 'pourrais'],
          ['il / elle', 'pourrait'],
          ['nous', 'pourrions'],
          ['vous', 'pourriez'],
          ['ils / elles', 'pourraient'],
        ],
        {
          given: [0, 3],
          explain: b('Note the double r (pourr-) in all conditional forms of pouvoir.', 'Attention aux deux r (pourr-) au conditionnel de pouvoir.'),
        },
      ),
      gap(
        P.complete,
        '___ de tenir les délais, pourriez-vous ___ ce devis avant mardi soir ?',
        [['Afin'], ['valider']],
        {
          choices: [
            ['Afin', 'Malgré', 'Pendant'],
            ['valider', 'annuler', 'courir'],
          ],
          explain: b('Afin de + infinitive = in order to; valider un devis = approve a quote.', 'Afin de + infinitif exprime le but ; valider signifie approuver.'),
        },
      ),
      ord(
        P.order,
        'Pourriez-vous nous confirmer votre accord avant demain midi ?',
        {
          tr: 'Could you confirm your agreement for us before tomorrow noon?',
          extra: ['si', 'voulez'],
          explain: b('Clean polite request structure: Pourriez-vous + pronoun + infinitive + object + deadline ?', 'Structure fluide : Pourriez-vous + pronom + infinitif + complément + délai ?'),
        },
      ),
      dlg(
        b('Sharpening a draft email', 'Améliorer un brouillon de courriel'),
        b('Camille helps Julien rewrite an abrupt request before sending it to a partner.', 'Camille aide Julien à adoucir un courriel un peu sec avant son envoi à un partenaire.'),
        [['Camille', 'f'], ['Julien', 'm']],
        [
          [0, 'Julien, ton brouillon dit « Envoyez les chiffres aujourd’hui ». C’est un peu sec pour un partenaire !', 'Julien, your draft says “Send the numbers today”. That is a bit blunt for a partner!'],
          [1, {
            options: [
              'Tu as raison. Il vaut mieux écrire : « Pourriez-vous nous transmettre ces chiffres d’ici jeudi 16 h ? »',
              'D’accord, j’écris : « Donnez les chiffres tout de suite ! »',
              'Alors je n’envoie aucun courriel du tout.',
            ],
            explain: b('Replacing the imperative with Pourriez-vous + specific deadline softens the message.', 'Remplacer l’impératif par Pourriez-vous et une date précise rend le ton professionnel.'),
          }],
          [0, 'Beaucoup mieux ! Ajoute aussi pourquoi tu en as besoin avant jeudi.', 'Much better! Also add why you need them before Thursday.'],
          [1, {
            options: [
              'Bonne idée : « Afin de préparer la présentation de vendredi, je vous remercie par avance. »',
              'Pas besoin, ils doivent deviner tout seuls.',
              'J’ajoute : « Faites vite s’il vous plaît merci salut. »',
            ],
            explain: b('Explaining the reason (Afin de préparer…) motivates faster replies.', 'Expliquer l’objectif avec Afin de donne du sens à l’échéance.'),
          }],
        ],
      ),
    ],
    [
      b('Justify deadlines with « Afin de… » so requests feel helpful rather than demanding.', 'Expliquez le motif de l’échéance avec « Afin de… » pour faciliter la coopération.'),
      b('Use the conditional (« Pourriez-vous… », « Je souhaiterais… ») instead of bare imperatives.', 'Remplacez l’impératif sec par le conditionnel poli.'),
      b('Remember the double -r- in « pourrais / pourriez ».', 'N’oubliez pas les deux r de « pourrais / pourriez ».'),
    ],
    [
      ['une échéance', b('a deadline', 'date limite')],
      ['valider', b('to approve / sign off', 'donner son accord')],
      ['faire part de ses retours', b('to share feedback', 'donner son avis')],
      ['afin de', b('in order to', 'pour (soutenu)')],
      ['transmettre', b('to forward / send over', 'faire parvenir')],
    ],
  ),

  lesson(
    C,
    3,
    ['emails-polite-reminders-closings', 'relances-polies-et-conclusions'],
    b('Polite reminders & modern closings', 'Relances courtoises et formules finales'),
    b('Follow up tactfully on unanswered emails and pick the exact closing formula for every recipient.', 'Relancer un courriel sans réponse avec tact et choisir la salutation finale adaptée.'),
    [
      b('Write gentle first and second reminders without sounding accusatory', 'Rédiger une première ou deuxième relance sans ton accusateur'),
      b('Point out a missing reply smoothly with « Sauf erreur de ma part »', 'Signaler un oubli avec diplomatie grâce à « Sauf erreur de ma part »'),
      b('Select the right closing between Cordialement, Bien à vous, and Bonne journée', 'Choisir la bonne formule finale selon le destinataire'),
    ],
    13,
    [
      card(
        b('Diplomatic follow-ups', 'L’art de relancer sans froisser'),
        b(
          'Even when someone missed your first message, assume goodwill. Open a reminder with **Je me permets de vous relancer au sujet de…** or **Avez-vous eu l’occasion de consulter notre proposition ?** If something seems overdue, soften with **Sauf erreur de ma part…**',
          'Même après un oubli, gardez un ton calme et constructif. Commencez par **Je me permets de vous relancer au sujet de…** ou **Avez-vous eu l’occasion de consulter notre proposition ?** Pour signaler un retard, adoucissez par **Sauf erreur de ma part…**',
        ),
        {
          ex: [
            ['Je me permets de revenir vers vous concernant notre devis envoyé le 8 mai.', 'I am following up regarding our quote sent on May 8.'],
            ['Sauf erreur de ma part, nous n’avons pas encore reçu votre bon de commande.', 'Unless I am mistaken, we have not yet received your purchase order.'],
          ],
        },
      ),
      trap(
        b('Choosing the right closing formula', 'Bien doser la formule finale'),
        b(
          '**Cordialement,** fits 80 % of daily business emails. **Bien cordialement,** feels slightly warmer, while **Bien à vous,** works well for respected peers and clients you already know. Save **Salutations distinguées** for formal letters—and never write *« Cdlt »* to an external client!',
          '**Cordialement,** convient dans 80 % des courriels pro. **Bien cordialement,** est plus chaleureux, et **Bien à vous,** sied aux partenaires ou clients connus. Réservez les **salutations distinguées** aux courriers officiels — et n’écrivez jamais *« Cdlt »* à un client !',
        ),
      ),
      flash(
        b('Follow-up & closings', 'Relances et conclusions'),
        [
          ['se permettre de relancer', b('to follow up politely', 'rappeler un message précédent')],
          ['avoir l’occasion de', b('to have the chance to', 'trouver le temps de')],
          ['sauf erreur de ma part', b('unless I am mistaken', 'précaution diplomatique')],
          ['prendre connaissance de', b('to read / review', 'lire attentivement')],
          ['Bien cordialement,', b('Kind regards,', 'formule finale chaleureuse')],
        ],
      ),
      doc(
        {
          look: 'email',
          title: b('Relance — Facture n° 2026-114', 'Relance — Facture n° 2026-114'),
          text: 'Objet : Rappel — Facture n° 2026-114 (échéance du 10 mai)\n\nBonjour Madame Laurent,\n\nJe me permets de revenir vers vous au sujet de la facture n° 2026-114, arrivée à échéance lundi dernier.\n\nSauf erreur de ma part, le règlement n’apparaît pas encore sur notre compte. Si le virement a déjà été effectué, merci de ne pas tenir compte de ce message.\n\nBien cordialement,\nLucas Bernard',
        },
        b('Why does Lucas include « Si le virement a déjà été effectué… »?', 'Pourquoi Lucas ajoute-t-il « Si le virement a déjà été effectué… » ?'),
        [
          b('To stay polite in case payment is already on its way', 'Pour rester courtois si le paiement est déjà parti'),
          b('To cancel the invoice completely', 'Pour annuler définitivement la facture'),
          b('To ask for a second payment', 'Pour demander un double paiement'),
          b('To complain about the bank closing', 'Pour se plaindre des horaires bancaires'),
        ],
        {
          explain: b('Adding that sentence prevents friction if the transfer crossed the reminder.', 'Cette précaution évite tout malaise si le virement est déjà en cours.'),
        },
      ),
      mc(
        P.best,
        [
          'Je me permets de revenir vers vous concernant la proposition envoyée le 12 ; avez-vous eu le temps d’en prendre connaissance ?',
          'Vous ne répondez jamais, c’est irrespectueux.',
          'Pourquoi vous ignorez mes mails depuis dix jours ?',
          'Répondez avant ce soir sinon c’est fini.',
        ],
        {
          fr: 'Vous envoyez une première relance à un prospect :',
          explain: b('Je me permets de revenir vers vous + polite question keeps doors open.', 'Je me permets de revenir vers vous et la question ouverte préservent la relation.'),
        },
      ),
      pairs(
        P.match,
        [
          ['relancer quelqu’un', b('to follow up with someone', 'rappeler une demande')],
          ['prendre connaissance de', b('to review / read through', 'consulter un document')],
          ['sauf erreur de ma part', b('unless I am mistaken', 'formule diplomatique')],
          ['ne pas tenir compte de', b('to disregard', 'ignorer si déjà réglé')],
          ['Bien à vous,', b('Warm regards,', 'salutation soignée')],
        ],
      ),
      gap(
        P.complete,
        'Je me ___ de vous relancer au ___ de notre dossier en attente.',
        [['permets'], ['sujet']],
        {
          choices: [
            ['permets', 'trompe', 'cache'],
            ['sujet', 'retard', 'objet'],
          ],
          explain: b('Je me permets de… au sujet de… is the classic polite reminder frame.', 'Je me permets de… au sujet de… lance toute relance avec tact.'),
        },
      ),
      ord(
        P.order,
        'Avez-vous eu l’occasion de relire la version corrigée ?',
        {
          tr: 'Have you had a chance to review the corrected version?',
          extra: ['jamais', 'pendant'],
          explain: b('Avoir l’occasion de + infinitive is softer than « Est-ce que vous avez lu… ? »', 'Avoir l’occasion de demande poliment si la personne a trouvé le temps.'),
        },
      ),
      write(
        b('Write a polite follow-up email', 'Rédigez un courriel de relance poli'),
        b('Write a complete follow-up email (45–85 words) to a client about a quote sent last week: include a clear subject line, polite reminder, soft new deadline, and proper closing.', 'Rédigez un courriel de relance complet (45–85 mots) à un client au sujet d’un devis envoyé la semaine dernière : incluez un objet clair, une relance courtoise, une nouvelle échéance et une formule finale adaptée.'),
        45,
        85,
        [
          b('Include a clear « Objet : » line', 'Inclure un « Objet : » précis'),
          b('Use a polite reminder phrase like « Je me permets de revenir vers vous »', 'Employer une formule de relance courtoise'),
          b('Close with « Cordialement » or « Bien cordialement »', 'Terminer par une formule finale professionnelle'),
        ],
        'Objet : Suivi de notre devis — Projet de refonte\n\nBonjour Madame Moreau,\n\nJe me permets de revenir vers vous concernant le devis envoyé mardi dernier. Avez-vous eu l’occasion d’en prendre connaissance ?\n\nAfin de réserver notre équipe pour début juin, pourriez-vous me confirmer votre retour d’ici jeudi ? Je reste bien entendu disponible par téléphone pour toute précision.\n\nBien cordialement,\nMarc Delacroix',
        { phrases: ['Objet :', 'Je me permets de revenir vers vous…', 'Avez-vous eu l’occasion de…', 'Bien cordialement,'] },
      ),
    ],
    [
      b('Open polite reminders with « Je me permets de vous relancer… » or « Avez-vous eu l’occasion de… ? »', 'Relancez avec tact : « Je me permets de… » ou « Avez-vous eu l’occasion de… ? »'),
      b('Soften overdue checks using « Sauf erreur de ma part… ».', 'Atténuez un rappel par « Sauf erreur de ma part… ».'),
      b('Use « Cordialement » / « Bien cordialement » daily and avoid shorthand like « Cdlt » with clients.', 'Utilisez « Cordialement » ou « Bien cordialement » sans abréviations.'),
    ],
    [
      ['relancer', b('to follow up / remind', 'recontacter après un silence')],
      ['prendre connaissance', b('to read / review', 'découvrir un document')],
      ['sauf erreur de ma part', b('unless I am mistaken', 'sous réserve d’erreur')],
      ['tenir compte de', b('to take into account', 'considérer')],
      ['bien cordialement', b('kind regards', 'formule de politesse')],
    ],
  ),
];

export default lessons;
