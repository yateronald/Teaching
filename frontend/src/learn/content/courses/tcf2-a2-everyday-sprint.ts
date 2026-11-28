import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In the TCF, locking in 100% of opening A1–A2 questions protects your overall score before tasks climb to B2 and C1. This high-speed sprint trains practical shop and transit signs, everyday receipts and forms, polite short dialogues and clean 60–115 word Task 1 messages.',
    'Au TCF, réussir sans faute les premières questions A1–A2 sécurise votre score global avant la montée vers le B2 et le C1. Ce sprint pratique entraîne à lire vite panneaux et horaires, comprendre formulaires, reçus et invitations, et rédiger efficacement la tâche 1 (60 à 115 mots).',
  ),
  outcomes: [
    b('Scan opening A1–A2 notices, opening hours and exceptions (sauf, complet, gratuit) in seconds', 'Repérer en quelques secondes horaires, tarifs et exceptions (sauf, complet, gratuit) sur un avis'),
    b('Decode everyday forms, store receipts, SMS invites and polite service replies', 'Comprendre formulaires simples, tickets de caisse, textos et réponses polies'),
    b('Avoid easy A2 score deductions in gender, prepositions (à/chez/en) and passé composé', 'Éviter les fautes A2 coûteuses de genre, prépositions (à/chez/en) et passé composé'),
    b('Write a complete, well-paced TCF Task 1 message covering every required bullet point', 'Rédiger un message complet de tâche 1 du TCF en répondant à toute la consigne'),
  ],
};

const C = 'tcf2-a2-everyday-sprint';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['everyday-errands-and-shop-signs', 'courses-du-quotidien-et-panneaux'],
    b('Everyday errands & shop signs', 'Courses du quotidien et panneaux'),
    b('Read French shop notices, clinic posters and transit alerts fast without missing exceptions.', 'Lire vite avis de commerces, affiches médicales et annonces de transport sans rater les exceptions.'),
    [
      b('Spot exception words first: sauf, uniquement, réservé à, complet, reporté', 'Repérer d’abord les mots clés : sauf, uniquement, réservé à, complet, reporté'),
      b('Identify hours, closures and payment or appointment rules on real notices', 'Trouver horaires, fermetures et conditions d’accès sur des avis réels'),
      b('Sort essential errand vocabulary for post office, pharmacy and municipal desks', 'Maîtriser le lexique des démarches simples à la poste, à la pharmacie et en mairie'),
    ],
    13,
    [
      exam(
        b('TCF Reading Sprint: Question First, Exceptions Second', 'Sprint lecture TCF : la question d’abord, les exceptions ensuite'),
        b(
          'In TCF A1–A2 reading items, you often have less than 40 seconds per sign or notice. Never read every word passively:\n1) Read the **question** and four choices first.\n2) Scan the sign directly for **trap words**: **sauf** (*except*), **uniquement** (*only*), **fermé pour congés** (*closed for holidays*), **sans rendez-vous** (*walk-in*), **complet** (*full / sold out*).',
          'Dans les premières questions de lecture du TCF, vous disposez souvent de moins de 40 secondes par panneau. Ne lisez pas tout passivement :\n1) Lisez d’abord **la question** et les choix.\n2) Repérez aussitôt les **mots-pièges** : **sauf**, **uniquement**, **fermé pour congés**, **sans rendez-vous**, **complet**.',
        ),
      ),
      doc(
        {
          look: 'notice',
          title: b('Pharmacy door sign', 'Affiche sur la porte de la pharmacie'),
          text: 'PHARMACIE DU MARCHÉ\nHoraires habituels : lundi – samedi, 8 h 30 – 19 h 30.\nFermeture exceptionnelle ce jeudi 15 mai pour inventaire.\nEn cas d’urgence, adressez-vous à la Pharmacie de la Gare (ouverte 24 h/24).',
        },
        b('Where should a customer go for medicine on Thursday 15 May?', 'Où doit aller un client pour acheter un médicament le jeudi 15 mai ?'),
        [
          b('To the station pharmacy (Pharmacie de la Gare)', 'À la Pharmacie de la Gare'),
          b('To the market pharmacy after 8:30 a.m.', 'À la Pharmacie du Marché après 8 h 30'),
          b('Come back on Thursday evening', 'Revenir jeudi en fin de journée'),
          b('Wait until Sunday morning', 'Attendre dimanche matin'),
        ],
        {
          timer: 35,
          explain: b('Fermeture exceptionnelle ce jeudi 15 mai redirects urgent customers to Pharmacie de la Gare.', 'La Pharmacie du Marché est exceptionnellement fermée ce jeudi ; il faut aller à la Pharmacie de la Gare.'),
        },
      ),
      doc(
        {
          look: 'notice',
          title: b('Transit alert', 'Alerte transport'),
          text: 'RÉSEAU BUS — LIGNE 4\nEn raison de travaux rue Carnot, l’arrêt « Mairie » n’est pas desservi jusqu’au 20 juin.\nMerci d’utiliser l’arrêt « Place Verte » situé à 150 mètres.',
        },
        b('What should passengers going to Town Hall do?', 'Que doivent faire les voyageurs qui souhaitent descendre près de la mairie ?'),
        [
          b('Get off at the Place Verte stop instead', 'Utiliser l’arrêt Place Verte'),
          b('Take Bus Line 150', 'Prendre la ligne 150'),
          b('Wait at the Mairie stop as usual', 'Attendre à l’arrêt Mairie comme d’habitude'),
          b('Walk after 20 June only', 'Prendre le bus uniquement après le 20 juin'),
        ],
        {
          timer: 35,
          explain: b('L’arrêt Mairie n’est pas desservi (not served); use Place Verte at 150 m.', 'L’arrêt Mairie n’étant pas desservi, il faut se reporter à l’arrêt Place Verte.'),
        },
      ),
      flash(
        b('High-frequency notice words', 'Mots clés des avis et panneaux'),
        [
          ['fermeture exceptionnelle', b('special/one-off closure', 'fermeture inhabituelle')],
          ['sans rendez-vous', b('walk-in / no appointment needed', 'accès libre sans réserver')],
          ['sauf le dimanche', b('except on Sundays', 'à l’exception du dimanche')],
          ['non desservi', b('not served (bus/train stop skipped)', 'arrêt non assuré')],
          ['pièce justificative', b('supporting document', 'document officiel prouvant un fait')],
        ],
      ),
      sort(
        b('Sort into Access Allowed / Open or Closed / Restricted.', 'Classez : Ouvert / Libre ou Fermé / Limité.'),
        [b('Open / Allowed', 'Ouvert / Libre'), b('Closed / Restricted', 'Fermé / Limité')],
        [
          ['entrée libre', 0],
          ['accès réservé au personnel', 1],
          ['ouvert sans rendez-vous', 0],
          ['séance complète', 1],
          ['fermé pour congés', 1],
          ['gratuit pour tous', 0],
        ],
      ),
      pairs(
        P.match,
        [
          ['envoyer un colis', b('to send a parcel', 'poster un paquet')],
          ['en espèces', b('in cash', 'en billets et pièces')],
          ['par carte sans contact', b('by contactless card', 'paiement rapide par carte')],
          ['faire la queue', b('to wait in line', 'attendre son tour')],
          ['le guichet', b('the service counter', 'comptoir d’accueil')],
        ],
      ),
      gap(
        P.complete,
        'La poste est ouverte tous les jours ___ le dimanche ; il faut présenter une ___ d’identité pour retirer un ___.',
        [['sauf'], ['pièce'], ['colis']],
        {
          choices: [
            ['sauf', 'sans', 'sous'],
            ['pièce', 'place', 'paire'],
            ['colis', 'cours', 'conseil'],
          ],
          explain: b('sauf le dimanche (except Sunday), pièce d’identité (ID), retirer un colis (pick up a parcel).', 'sauf le dimanche, pièce d’identité et retirer un colis.'),
        },
      ),
      ord(
        P.order,
        'Le cabinet médical reste ouvert sans rendez-vous jusqu’à dix-huit heures.',
        {
          tr: b('The medical clinic stays open without an appointment until 6 p.m.', 'Le cabinet médical reste ouvert sans rendez-vous jusqu’à dix-huit heures.'),
          extra: ['sauf'],
          explain: b('cabinet médical (clinic) + sans rendez-vous (walk-in) + jusqu’à (until).', 'cabinet médical + sans rendez-vous + jusqu’à dix-huit heures.'),
        },
      ),
    ],
    [
      b('Scan the question first, then hunt for exceptions (sauf, uniquement, non desservi, complet).', 'Lisez la question d’abord, puis repérez les restrictions (sauf, uniquement, non desservi, complet).'),
      b('Learn everyday errand nouns: colis, guichet, pièce d’identité, espèces, sans rendez-vous.', 'Retenez les mots des courses : colis, guichet, pièce d’identité, espèces, sans rendez-vous.'),
      b('Watch negative notices: « n’est pas desservi » means the bus will NOT stop there.', 'Repérez les négations : « n’est pas desservi » signifie que le bus ne s’y arrête pas.'),
    ],
    [
      ['un colis', b('a parcel / package', 'paquet envoyé par la poste')],
      ['un arrêt desservi', b('a stop served by transit', 'arrêt où le bus passe')],
      ['en espèces', b('in cash', 'paiement en monnaie')],
      ['une fermeture exceptionnelle', b('a temporary special closure', 'fermeture inhabituelle')],
    ],
  ),

  lesson(
    C,
    2,
    ['reading-forms-receipts-and-invitations', 'lire-formulaires-tickets-et-invitations'],
    b('Forms, receipts & invitations', 'Formulaires, tickets et invitations'),
    b('Handle administrative forms, exchange policies, text messages and polite phone booking.', 'Comprendre formulaires, conditions d’échange, SMS amicaux et réservations polies.'),
    [
      b('Decode standard French form fields (nom de naissance, justificatif de domicile, code postal)', 'Comprendre les rubriques de formulaire (nom de naissance, justificatif de domicile, code postal)'),
      b('Spot deadlines and conditions on store receipts and SMS invitations', 'Repérer délais et conditions sur un ticket de caisse ou un SMS d’invitation'),
      b('Reply politely to a service desk or clinic receptionist in an A2 dialogue', 'Répondre poliment à un accueil médical ou administratif au niveau A2'),
    ],
    13,
    [
      card(
        b('Form fields & polite service words', 'Champs de formulaire et formules utiles'),
        b(
          'Everyday French forms and tickets rely on compact expressions:\n• **Nom de famille / Nom de naissance**: surname / maiden name.\n• **Date et lieu de naissance**: date and place of birth.\n• **Justificatif de domicile**: proof of address (electricity/phone bill, lease).\n• **Sous 15 jours / Dans un délai de…**: within 15 days.\n• **Avoir (en magasin)**: store credit (NOT a cash refund = *remboursement*!).',
          'Les formulaires et tickets emploient des formules précises :\n• **Nom de famille / Nom de naissance** : nom officiel.\n• **Date et lieu de naissance** : quand et où vous êtes né.\n• **Justificatif de domicile** : facture récente ou bail.\n• **Sous 15 jours** : avant la fin de 15 jours.\n• **Un avoir (en magasin)** : bon d’achat (différent d’un *remboursement* en argent !).',
        ),
      ),
      doc(
        {
          look: 'receipt',
          title: b('Clothing store receipt', 'Ticket de caisse — Mode Ville'),
          text: 'MODE VILLE — LYON\nArticle acheté : Pull laine bleu — 49,00 €\nÉchange ou avoir possible sous 14 jours sur présentation du ticket et avec étiquette attachée.\nAucun remboursement en espèces. Sous-vêtements non échangés.',
        },
        b('What can you get if the blue sweater does not fit and you bring it back after 5 days with the tag?', 'Que pouvez-vous obtenir si vous rapportez le pull après 5 jours avec son étiquette ?'),
        [
          b('An exchange or store credit (avoir)', 'Un échange ou un avoir en magasin'),
          b('A cash refund at the till', 'Un remboursement en espèces'),
          b('Nothing, because 14 days have passed', 'Rien, car le délai est dépassé'),
          b('Only a partial discount on underwear', 'Une réduction sur un autre article uniquement'),
        ],
        {
          timer: 40,
          explain: b('Within 14 days with tag and receipt, exchange or store credit (avoir) is possible—no cash refund.', 'Sous 14 jours avec ticket et étiquette : échange ou avoir possible, pas de remboursement en espèces.'),
        },
      ),
      doc(
        {
          look: 'sms',
          text: 'Salut Nadia ! Finalement on fête l’anniversaire de Paul vendredi à 19 h chez moi (12 rue des Lilas) et non samedi au restaurant. Tu peux apporter une tarte ou des jus de fruits ? Confirme-moi avant mercredi soir ! Bises, Claire',
        },
        b('What changed about Paul’s birthday party?', 'Qu’est-ce qui a changé pour l’anniversaire de Paul ?'),
        [
          b('Both the day and the place changed', 'Le jour et le lieu ont changé'),
          b('Only the time moved from 7 p.m. to 8 p.m.', 'Seule l’heure a changé'),
          b('It will still take place at the restaurant on Saturday', 'La fête reste samedi au restaurant'),
          b('Nadia does not need to bring anything', 'Nadia ne doit rien apporter'),
        ],
        {
          timer: 35,
          explain: b('Originally Saturday at a restaurant; now Friday at 7 p.m. at Claire’s flat.', 'La fête passe du restaurant samedi à vendredi soir chez Claire.'),
        },
      ),
      flash(
        b('Forms & receipts vocabulary', 'Lexique formulaires et tickets'),
        [
          ['un justificatif de domicile', b('proof of address (utility bill/lease)', 'facture ou bail prouvant l’adresse')],
          ['un avoir', b('a store credit voucher', 'bon d’achat en magasin')],
          ['un remboursement', b('a refund', 'argent rendu au client')],
          ['sous 14 jours', b('within 14 days', 'dans un délai de 14 jours')],
          ['une pièce d’identité', b('an ID card / passport', 'passeport ou carte nationale')],
        ],
      ),
      mc(
        P.meaning,
        [
          'Une facture récente ou une attestation prouvant votre adresse actuelle.',
          'Votre passeport ou votre permis de conduire uniquement.',
          'Un billet de train vers votre ville natale.',
          'Votre carte bancaire et votre code secret.',
        ],
        {
          fr: 'Dans un formulaire d’inscription, que faut-il fournir pour « un justificatif de domicile » ?',
          explain: b('Justificatif de domicile proves where you live (bill, rent receipt, lease).', 'Un justificatif de domicile prouve votre adresse (facture d’eau, d’électricité, bail).'),
        },
      ),
      gap(
        P.complete,
        'Pour valider votre carte, cochez la ___ correspondante, indiquez votre ___ de naissance et joignez un ___ de domicile.',
        [['case'], ['lieu'], ['justificatif']],
        {
          choices: [
            ['case', 'caisse', 'carte'],
            ['lieu', 'ligne', 'loyer'],
            ['justificatif', 'journal', 'jeu'],
          ],
          explain: b('cocher la case (tick the box), lieu de naissance (place of birth), justificatif de domicile (proof of address).', 'cocher la case, lieu de naissance et justificatif de domicile.'),
        },
      ),
      dlg(
        b('Moving a dental appointment', 'Déplacer un rendez-vous chez le dentiste'),
        b('You call the clinic reception to reschedule your Thursday appointment.', 'Vous appelez le secrétariat pour reporter votre rendez-vous de jeudi.'),
        [['Secrétaire', 'f'], ['Vous', 'm']],
        [
          [0, 'Cabinet du docteur Morel, bonjour ! Que puis-je faire pour vous ?', 'Dr Morel’s office, hello! How can I help you?'],
          [1, {
            options: [
              'Bonjour Madame, j’avais rendez-vous jeudi à 10 h, mais j’ai un imprévu. Pourrais-je le reporter à vendredi ?',
              'Salut, je viens pas jeudi, mets-moi vendredi !',
              'Bonjour, le docteur il veut pas travailler jeudi ?',
            ],
            explain: b('Polite opening (Bonjour Madame), past imparfait context (j’avais), and polite conditional request (Pourrais-je…).', 'Formule polie : Bonjour Madame + contexte + demande au conditionnel (Pourrais-je…).'),
          }],
          [0, 'Bien sûr, voyons… Nous avons une place vendredi à 14 h 30. Cela vous convient-il ?', 'Of course, let’s check… We have an opening Friday at 2:30 p.m. Does that suit you?'],
          [1, {
            options: [
              'Oui, c’est parfait ! Est-ce que je dois apporter ma carte d’assurance maladie ?',
              'Ouais, donne-moi l’heure sur un ticket.',
              'Non, c’est gratuit ou pas ?',
            ],
            explain: b('Confirming smoothly and asking clearly what document to bring.', 'Confirmation polie et question utile sur les documents à apporter.'),
          }],
        ],
      ),
      ord(
        P.order,
        'Merci de confirmer votre présence par message avant mercredi soir.',
        {
          tr: b('Please confirm your attendance by message before Wednesday evening.', 'Merci de confirmer votre présence par message avant mercredi soir.'),
          extra: ['après'],
          explain: b('Merci de + infinitive is a natural polite formula in messages.', 'Merci de + infinitif est très courant dans les avis et textos.'),
        },
      ),
    ],
    [
      b('Know form words: cocher la case, nom de naissance, justificatif de domicile, sous 14 jours.', 'Maîtrisez les champs : cocher la case, nom de naissance, justificatif de domicile, sous 14 jours.'),
      b('Distinguish un avoir (store credit) from un remboursement (cash/card refund).', 'Distinguez un avoir (bon d’achat) d’un remboursement.'),
      b('In SMS and phone calls, watch whether day, time OR location changed.', 'Surveillez si le changement porte sur le jour, l’heure OU le lieu.'),
    ],
    [
      ['cocher une case', b('to tick a box', 'marquer une petite case d’un formulaire')],
      ['un avoir', b('a store credit', 'bon utilisable en magasin')],
      ['un imprévu', b('an unexpected conflict / event', 'événement soudain')],
      ['reporter un rendez-vous', b('to postpone an appointment', 'déplacer à une date plus tardive')],
    ],
  ),

  lesson(
    C,
    3,
    ['tcf-a2-task1-message-sprint', 'tcf-a2-sprint-tache-1-message'],
    b('TCF Task 1 message sprint (60–115 words)', 'Sprint tâche 1 du TCF (60–115 mots)'),
    b('Score cleanly on TCF Task 1 by answering every prompt point without tu/vous or preposition slips.', 'Réussir la tâche 1 du TCF en traitant toute la consigne sans faute de tu/vous ni de préposition.'),
    [
      b('Check all 3–4 required bullets in a Task 1 prompt before writing', 'Repérer tous les points obligatoires d’une consigne de tâche 1 avant d’écrire'),
      b('Fix frequent A2 slips: chez le dentiste, en bus, à 15 h, je suis allé(e), j’ai pris', 'Éviter les fautes A2 fréquentes : chez le dentiste, en bus, à 15 h, je suis allé(e), j’ai pris'),
      b('Write a crisp 60–115 word invitation or update with clean connectors', 'Rédiger un message fluide de 60 à 115 mots avec des connecteurs simples'),
    ],
    13,
    [
      exam(
        b('How TCF Task 1 is scored at A2–B1', 'Comment la tâche 1 du TCF est évaluée'),
        b(
          'Task 1 asks for a short message (email, postcard, or SMS) of **60 to 120 words**. Three habits win easy points:\n1) **Stay inside the word window** (aim for **80–105 words** — never under 60!).\n2) **Answer EVERY question in the prompt** (date, place, reason, request/question back).\n3) **Keep `tu` or `vous` consistent** from greeting (*Salut Léa !* / *Bonjour Madame,*) to sign-off (*À samedi !* / *Cordialement,*).',
          'La tâche 1 demande un message court de **60 à 120 mots** (courriel, carte ou message). Trois réflexes assurent la note :\n1) **Respecter la longueur** (visez **80–105 mots**, jamais moins de 60 !).\n2) **Traiter TOUTE la consigne** (date, lieu, raison, proposition ou question).\n3) **Garder `tu` ou `vous` du début à la fin** (*Salut Léa ! … À samedi !* ou *Bonjour Madame, … Cordialement,*).',
        ),
      ),
      trap(
        b('Four A2 mistakes examiners catch immediately', 'Quatre erreurs A2 repérées dès la première ligne'),
        b(
          '1) **People take `chez`, places take `à / au / à la`**: *Je suis allé **chez** le médecin* (NOT *au médecin*), *à la gare*.\n2) **Transport**: *en train, en métro, en bus* vs *à pied, à vélo*.\n3) **Time**: *Le cours commence **à** 18 h* (NOT *en 18 h*).\n4) **Passé composé**: **être** with *aller, venir, arriver, partir, rester* (*je suis resté(e)*, *nous sommes partis*), **avoir** with *prendre, faire, voir, acheter* (*j’ai pris le métro*, NOT *je suis pris*!).',
          '1) **`chez` devant une personne, `à / au / à la` devant un lieu** : *chez le médecin*, *à la pharmacie*.\n2) **Transports** : *en train, en bus, en métro* mais *à pied, à vélo*.\n3) **Heure** : *à 18 h* (jamais *en 18 h*).\n4) **Passé composé** : **être** avec *aller, venir, arriver, partir, rester* ; **avoir** avec *prendre, faire, voir, acheter* (*j’ai pris*, jamais *je suis pris* !).',
        ),
      ),
      flash(
        b('Task 1 building blocks', 'Formules prêtes pour la tâche 1'),
        [
          ['Salut Samir ! Merci pour ton message.', b('Warm opening to a friend (tu)', 'Ouverture amicale (tu)')],
          ['Je te propose de nous retrouver à 14 h.', b('Clear time + meeting proposal', 'Proposition claire d’heure et lieu')],
          ['D’abord… ensuite… finalement…', b('Simple chronological connectors', 'Connecteurs temporels simples')],
          ['Est-ce que tu peux apporter… ?', b('Polite closing request to a friend', 'Demande simple en fin de message')],
          ['Dis-moi si ça te convient ! À bientôt,', b('Natural Task 1 sign-off', 'Clôture naturelle de tâche 1')],
        ],
      ),
      sort(
        b('Sort by preposition: chez / à or en.', 'Classez : chez / à ou en.'),
        [b('chez / à (au, à la)', 'chez / à (au, à la)'), b('en', 'en')],
        [
          ['aller ___ le dentiste (chez)', 0],
          ['voyager ___ train (en)', 1],
          ['se retrouver ___ 19 heures (à)', 0],
          ['arriver ___ retard (en)', 1],
          ['rentrer ___ pied (à)', 0],
          ['partir ___ vacances (en)', 1],
        ],
      ),
      mc(
        P.best,
        [
          'Hier soir, je suis allé chez le médecin en bus, puis j’ai acheté des médicaments à la pharmacie.',
          'Hier soir, j’ai allé au médecin par bus, puis je suis acheté des médicaments chez la pharmacie.',
          'Hier soir, je suis allé au médecin en bus, puis j’ai acheté des médicaments chez la pharmacie.',
          'Hier soir, j’ai allé chez le médecin en bus, puis j’ai acheté des médicaments à la pharmacie.',
        ],
        {
          explain: b('je suis allé chez le médecin (être + chez person), en bus, j’ai acheté à la pharmacie (avoir + à place).', 'je suis allé chez le médecin, en bus, j’ai acheté à la pharmacie.'),
        },
      ),
      gap(
        P.completeText,
        'Salut Lucas ! Samedi prochain, j’organise un dîner ___ moi ___ 19 h 30. D’abord, nous mangerons des pâtes, ___ nous regarderons un film. Tu peux venir ___ métro ?',
        [['chez'], ['à'], ['ensuite'], ['en']],
        {
          choices: [
            ['chez', 'à', 'en'],
            ['à', 'en', 'pour'],
            ['ensuite', 'avant', 'pendant'],
            ['en', 'à', 'chez'],
          ],
          explain: b('chez moi (at my place), à 19 h 30 (exact time), ensuite (then), en métro (by metro).', 'chez moi, à 19 h 30, ensuite et en métro.'),
        },
      ),
      ord(
        P.order,
        'Dis-moi vite si tu es libre samedi après-midi pour visiter le musée.',
        {
          tr: b('Tell me quickly if you are free Saturday afternoon to visit the museum.', 'Dis-moi vite si tu es libre samedi après-midi pour visiter le musée.'),
          extra: ['en'],
          explain: b('Natural A2 Task 1 question with si + present tense and pour + infinitive.', 'Question directe naturelle pour une tâche 1 : si + présent + pour + infinitif.'),
        },
      ),
      write(
        b('TCF Task 1 Sprint (60–115 words)', 'Sprint tâche 1 du TCF (60–115 mots)'),
        b('You moved into a new apartment last weekend. Write an email (60–115 words) to your friend Sara: describe your new neighbourhood briefly, invite her for tea on Sunday afternoon, give the exact time and bus/metro stop, and ask her what snack she prefers.', 'Vous avez déménagé le week-end dernier. Écrivez un courriel (60–115 mots) à votre amie Sara : décrivez brièvement votre nouveau quartier, invitez-la pour un goûter dimanche après-midi, donnez l’heure exacte et l’arrêt de bus ou de métro, et demandez-lui ce qu’elle préfère manger.'),
        60,
        115,
        [
          b('Consistent tu form from greeting to sign-off', 'Tutoiement constant du début à la signature'),
          b('Neighbourhood detail + Sunday time + transit stop', 'Description du quartier + heure dimanche + arrêt de transport'),
          b('Direct question about her snack preference (60–115 words)', 'Question sur ses goûts pour le goûter (60–115 mots)'),
        ],
        'Salut Sara !\n\nBonne nouvelle : j’ai enfin déménagé samedi dernier ! Mon nouvel appartement est clair et le quartier est très agréable : il y a une boulangerie, un petit parc et un marché juste en bas de ma rue.\n\nJe t’invite chez moi dimanche après-midi à 16 h pour prendre le thé ensemble. Pour venir, c’est très simple : prends le métro ligne 2 jusqu’à l’arrêt « Parc » puis marche trois minutes.\n\nDis-moi vite si tu préfères un gâteau au chocolat ou une tarte aux pommes !\n\nÀ dimanche,\nNadia',
      ),
    ],
    [
      b('Cover every point of a Task 1 prompt and keep your word count safely inside 60–120 words.', 'Traitez tous les points de la consigne en restant bien entre 60 et 120 mots.'),
      b('Stay strictly consistent with tu or vous from greeting to sign-off.', 'Gardez le même registre (tu ou vous) du début à la fin du message.'),
      b('Verify chez + person, à + time/place, en + transport, and être vs avoir past participles.', 'Vérifiez chez + personne, à + heure/lieu, en + transport et être/avoir au passé composé.'),
    ],
    [
      ['déménager', b('to move house', 'changer de logement')],
      ['le goûter', b('afternoon tea / snack', 'petit repas de l’après-midi')],
      ['convenir à quelqu’un', b('to suit someone (time/plan)', 'être pratique pour quelqu’un')],
      ['une consigne', b('exam prompt / instructions', 'directives d’un exercice')],
    ],
  ),
];

export default lessons;
