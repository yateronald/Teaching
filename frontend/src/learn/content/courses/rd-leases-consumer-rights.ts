import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French leases, warranty notices, and cancellation letters look intimidating until you know the legal keywords. Practise reading deposit clauses, inventory rules, 14-day cooling-off rights, and registered-mail notice templates at B1 level.',
    'Baux d’habitation, fiches de garantie et lettres de résiliation paraissent complexes tant qu’on ne maîtrise pas leurs mots clés. Entraînez-vous à lire clauses de dépôt, délai de rétractation de 14 jours et courriers de préavis au niveau B1.',
  ),
  outcomes: [
    b('Decode rental lease terms: dépôt de garantie, état des lieux, and provision sur charges', 'Décoder les clauses d’un bail : dépôt de garantie, état des lieux et charges'),
    b('Understand online cooling-off periods (rétractation), return fees, and statutory warranties', 'Comprendre délai de rétractation, frais de retour et garanties légales'),
    b('Read formal LRAR notice and cancellation letters with exact deadlines and references', 'Lire des lettres de préavis et résiliation en recommandé avec références exactes'),
    b('Spot exclusions and traps hidden in fine print before signing or returning items', 'Repérer exceptions et pièges juridiques avant de signer ou de renvoyer un achat'),
  ],
};

const LEASE: Doc = {
  look: 'letter',
  title: b('Lease excerpt – Furnished studio', 'Extrait de bail – Studio meublé'),
  text: 'CONTRAT DE LOCATION MEUBLÉE (Loi Alur)\n\nLoyer mensuel hors charges : 780 € | Provision sur charges : 70 € (eau froide, entretien des parties communes). Une régularisation annuelle sera effectuée selon les dépenses réelles.\n\nDépôt de garantie : 1 560 € (deux mois de loyer hors charges), versé à la signature et restitué dans un délai maximal de deux mois après la remise des clés si l’état des lieux de sortie est conforme.\n\nPréavis du locataire : un mois à tout moment, par lettre recommandée avec accusé de réception (LRAR) ou remise en main propre contre récépissé.',
};

const WARRANTY: Doc = {
  look: 'notice',
  title: b('After-sales terms & returns', 'Conditions de retour et garantie SAV'),
  text: 'CONDITIONS GÉNÉRALES DE VENTE – ÉlectroMaison\n\n1. Droit de rétractation : Pour tout achat en ligne, vous disposez d’un délai de 14 jours à compter de la réception du colis pour changer d’avis, sans motif. Les frais de retour restent à la charge de l’acheteur. Sont exclus : les articles personnalisés et les logiciels déjà ouverts.\n\n2. Garantie légale de conformité : Tout appareil neuf bénéficie d’une garantie de 2 ans couvrant les pannes de fabrication (pièces et main-d’œuvre incluses), à l’exclusion de la casse accidentelle.',
};

const NOTICE_LETTER: Doc = {
  look: 'letter',
  title: b('Cancellation letter (LRAR)', 'Lettre de résiliation (LRAR)'),
  text: 'Objet : Résiliation de mon contrat d’abonnement n° 84920-B\nEnvoi en recommandé avec accusé de réception\n\nMadame, Monsieur,\n\nPar la présente, je vous informe de ma décision de résilier mon contrat souscrit le 14 mars 2024, conformément à l’article 7 des conditions générales.\n\nAyant déménagé à l’étranger pour motif professionnel (justificatif joint), cette résiliation intervient sans frais de pénalité et prendra effet à compter de la réception de ce courrier, soit au plus tard le 30 novembre.\n\nJe vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.',
};

const C = 'rd-leases-consumer-rights';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['rental-leases-and-deposits', 'baux-de-location-et-caution'],
    b('Rental leases, deposits & inventory', 'Baux de location et dépôt de garantie'),
    b('Understand French rent breakdowns, deposit caps, move-out inspections, and tenant notice.', 'Comprendre loyer hors charges, dépôt de garantie, état des lieux et préavis locataire.'),
    [
      b('Distinguish provision sur charges from loyer hors charges', 'Distinguer provision sur charges et loyer hors charges'),
      b('Know what happens to the dépôt de garantie at move-out', 'Comprendre le remboursement du dépôt de garantie après l’état des lieux'),
      b('Identify valid delivery methods for a tenant notice letter', 'Repérer les modes d’envoi valables pour donner son préavis'),
    ],
    13,
    [
      card(
        b('French lease essentials', 'Les clauses clés d’un bail français'),
        b(
          'A French lease separates **loyer hors charges** (base rent) from **charges** (building fees/water). In a **bail meublé** (furnished lease), the **dépôt de garantie** (security deposit) is capped at **two months of base rent** (one month for unfurnished) and returned after comparing the move-in and move-out **état des lieux** (condition report).',
          'Un bail distingue le **loyer hors charges** et les **charges** (entretien, eau). En **bail meublé**, le **dépôt de garantie** est plafonné à **deux mois hors charges** (un mois en vide) et restitué après comparaison des **états des lieux** d’entrée et de sortie.',
        ),
        {
          ex: [
            ['Le loyer total atteint huit cent cinquante euros charges comprises.', 'Total rent comes to 850 euros including utilities.'],
            ['L’état des lieux de sortie permet de vérifier le logement.', 'The move-out inspection checks the apartment’s condition.'],
            ['Le locataire dispose d’un préavis d’un mois.', 'The tenant has a one-month notice period.'],
          ],
        },
      ),
      trap(
        b('Dépôt de garantie vs caution vs provision', 'Dépôt, caution ou provision ?'),
        b(
          'In everyday speech people say *la caution* for the deposit, yet in legal leases **la caution** often means the **guarantor** (person who co-signs)! Also note **provision sur charges**: you pay 70 €/month upfront, then once a year (**régularisation annuelle**) you settle any difference against real bills.',
          'À l’oral, on dit souvent *la caution* pour l’argent bloqué, alors que juridiquement **la caution** désigne souvent la **personne garante** ! Notez aussi **provision sur charges** : vous payez une avance mensuelle, ajustée ensuite une fois par an (**régularisation annuelle**) selon les dépenses réelles.',
        ),
      ),
      doc(
        LEASE,
        b('How much does the tenant pay in total every month (rent + charges)?', 'Combien le locataire paie-t-il au total chaque mois (loyer + charges) ?'),
        [
          '850 € (780 € + 70 €)',
          '780 € tout compris',
          '1 560 € par mois',
          '710 € hors eau froide',
        ],
        {
          explain: b('780 € base rent + 70 € advance for charges = 850 € per month.', '780 € de loyer hors charges + 70 € de provision sur charges = 850 € par mois.'),
        },
      ),
      doc(
        LEASE,
        b('Under what condition is the 1,560 € deposit returned within two months?', 'À quelle condition le dépôt de 1 560 € est-il rendu sous deux mois ?'),
        [
          b('The move-out condition report matches the original state.', 'L’état des lieux de sortie est conforme.'),
          b('The tenant stays for at least two full years.', 'Le locataire reste au moins deux années complètes.'),
          b('Annual building charges drop below 70 € per month.', 'Les charges annuelles baissent sous 70 € par mois.'),
          b('The tenant finds a new renter before returning the keys.', 'Le locataire trouve un remplaçant avant de rendre les clés.'),
        ],
        {
          explain: b('The clause reads: « restitué dans un délai maximal de deux mois après la remise des clés si l’état des lieux de sortie est conforme ».', 'Le texte précise : « si l’état des lieux de sortie est conforme ».'),
        },
      ),
      flash(
        b('Lease terms', 'Vocabulaire du bail'),
        [
          ['le dépôt de garantie', b('security deposit', 'somme bloquée pour couvrir d’éventuels dégâts')],
          ['l’état des lieux', b('inventory / condition report', 'constat écrit de l’état du logement')],
          ['la remise des clés', b('handing back the keys', 'restitution des clés en fin de bail')],
          ['le préavis', b('notice period', 'délai avant de quitter le logement')],
          ['le récépissé', b('signed receipt of handover', 'preuve écrite de remise d’un document')],
        ],
      ),
      pairs(
        P.match,
        [
          ['hors charges', b('excluding utilities / building fees', 'sans les charges locatives')],
          ['parties communes', b('shared building areas', 'hall, escalier, cour de l’immeuble')],
          ['régularisation annuelle', b('annual utility adjustment', 'calcul réel une fois par an')],
          ['remise en main propre', b('hand-delivered in person', 'donné directement contre signature')],
        ],
      ),
      gap(
        P.complete,
        'En location meublée, le dépôt de ___ est ___ après l’état des lieux si aucun dégât n’est constaté.',
        [['garantie'], ['restitué']],
        {
          choices: [
            ['garantie', 'préavis', 'loyer'],
            ['restitué', 'versé', 'effectué'],
          ],
          explain: b('Security deposit = dépôt de garantie; returned/refunded = restitué.', 'Le dépôt de garantie est restitué si le logement est rendu en bon état.'),
        },
      ),
      ord(
        P.order,
        'Le locataire doit respecter un préavis d’un mois avant son départ.',
        {
          tr: 'The tenant must observe a one-month notice period before leaving.',
          extra: ['annuelle'],
          explain: b('Le locataire + doit respecter + un préavis d’un mois + avant son départ.', 'Le locataire + doit respecter + un préavis d’un mois + avant son départ.'),
        },
      ),
    ],
    [
      b('Loyer hors charges + provision sur charges = monthly total; régularisation annuelle adjusts later.', 'Loyer hors charges + provision sur charges = total mensuel, ajusté une fois par an.'),
      b('A furnished lease allows a deposit up to 2 months’ base rent, tied to the état des lieux.', 'En meublé, le dépôt peut atteindre 2 mois hors charges et dépend de l’état des lieux.'),
      b('Valid notice requires LRAR or hand delivery with a signed récépissé.', 'Un préavis valide exige une LRAR ou une remise en main propre contre récépissé.'),
    ],
    [
      ['le dépôt de garantie', b('security deposit', 'somme versée à l’entrée')],
      ['l’état des lieux', b('condition report', 'document détaillant l’état du bien')],
      ['le préavis', b('notice period', 'délai légal avant départ')],
      ['le récépissé', b('acknowledgement receipt', 'reçu prouvant la remise')],
    ],
  ),

  lesson(
    C,
    2,
    ['warranties-and-cooling-off-rights', 'garanties-et-delai-de-retractation'],
    b('Warranties & cooling-off rights', 'Garanties et délai de rétractation'),
    b('Read online return policies, 14-day cooling-off clauses, and 2-year warranty limits.', 'Lire les politiques de retour en ligne, le délai de rétractation et la garantie légale.'),
    [
      b('Understand the 14-day droit de rétractation and when it starts', 'Comprendre le droit de rétractation de 14 jours et son point de départ'),
      b('Spot exclusions such as personalised goods and accidental breakage', 'Repérer les exclusions : biens personnalisés et casse accidentelle'),
      b('Tell who pays return shipping under à la charge de l’acheteur', 'Identifier qui paie le retour avec à la charge de l’acheteur'),
    ],
    13,
    [
      card(
        b('French consumer rights at a glance', 'Les droits clés du consommateur'),
        b(
          'In France and the EU, online purchases carry a **délai de rétractation de 14 jours** (14-day cooling-off period) starting from **la réception du colis** (delivery, not order date!). Meanwhile, the **garantie légale de conformité** lasts **2 ans** and covers manufacturing defects (**pièces et main-d’œuvre** = parts and labour).',
          'En France et dans l’UE, tout achat en ligne ouvre un **délai de rétractation de 14 jours** dès **la réception du colis** (pas la date de commande !). La **garantie légale de conformité** dure **2 ans** pour les pannes de fabrication (**pièces et main-d’œuvre** comprises).',
        ),
        {
          ex: [
            ['Vous pouvez changer d’avis sans justifier de motif.', 'You may change your mind without giving a reason.'],
            ['Les frais de retour restent à la charge de l’acheteur.', 'Return shipping costs remain the buyer’s responsibility.'],
            ['La casse accidentelle est exclue de la garantie.', 'Accidental breakage is excluded from the warranty.'],
          ],
        },
      ),
      doc(
        WARRANTY,
        b('Which of these items CANNOT be returned under the 14-day cooling-off right?', 'Lequel de ces articles NE peut PAS être renvoyé au titre des 14 jours de rétractation ?'),
        [
          b('An engraved mug made with your custom initials', 'Une tasse gravée à vos initiales sur commande'),
          b('An unopened coffee maker bought on sale', 'Une cafetière neuve non ouverte achetée en ligne'),
          b('A toaster unpacked and tested once without damage', 'Un grille-pain déballé sans abîmer l’appareil'),
          b('A kettle delivered 6 days ago that you no longer want', 'Une bouilloire reçue il y a 6 jours dont vous ne voulez plus'),
        ],
        {
          explain: b('Clause 1 explicitly excludes « les articles personnalisés et les logiciels déjà ouverts ».', 'L’article 1 exclut expressément « les articles personnalisés et les logiciels déjà ouverts ».'),
        },
      ),
      doc(
        WARRANTY,
        b('Your blender stops working after 15 months due to a motor defect. What applies?', 'Votre mixeur tombe en panne après 15 mois à cause d’un défaut moteur. Que prévoit le texte ?'),
        [
          b('Free repair of parts and labour under the 2-year warranty', 'Réparation pièces et main-d’œuvre couverte par la garantie de 2 ans'),
          b('Nothing, because the 14-day return window has passed', 'Rien, car le délai de 14 jours est dépassé'),
          b('Only parts are free; you pay the technician’s labour', 'Seules les pièces sont gratuites ; vous payez la main-d’œuvre'),
          b('You must pay return shipping without warranty coverage', 'Vous devez payer sans bénéficier de la garantie'),
        ],
        {
          explain: b('Manufacturing faults within 2 years are covered (pièces et main-d’œuvre incluses).', 'Les pannes de fabrication sous 2 ans sont couvertes pièces et main-d’œuvre incluses.'),
        },
      ),
      sort(
        b('Sort each case under ÉlectroMaison’s rules.', 'Classez chaque situation selon le règlement d’ÉlectroMaison.'),
        [b('Covered right / Free', 'Droit couvert / Gratuit'), b('Excluded or Buyer pays', 'Exclu ou aux frais de l’acheteur')],
        [
          ['Changer d’avis sous 14 jours sans motif', 0],
          ['Panne de fabrication après 18 mois', 0],
          ['Frais postaux pour renvoyer un article non voulu', 1],
          ['Écran fissuré après une chute accidentelle', 1],
          ['Logiciel dont le sceau a été ouvert', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['à compter de la réception', b('starting from delivery', 'dès le jour de livraison')],
          ['sans motif', b('without giving a reason', 'sans avoir à se justifier')],
          ['pièces et main-d’œuvre', b('parts and labour', 'composants et travail du réparateur')],
          ['à la charge de l’acheteur', b('paid by the buyer', 'aux frais du client')],
        ],
      ),
      gap(
        P.complete,
        'Le délai de ___ de 14 jours court à compter de la ___ du colis.',
        [['rétractation'], ['réception']],
        {
          choices: [
            ['rétractation', 'garantie', 'casse'],
            ['réception', 'panne', 'vente'],
          ],
          explain: b('Cooling-off period = délai de rétractation; starts on delivery = réception.', 'Le délai de rétractation commence dès la réception du colis.'),
        },
      ),
      dlg(
        b('Checking a return with customer support', 'Vérifier un retour avec le service client'),
        b('You contact ÉlectroMaison support to return an unopened kettle delivered yesterday.', 'Vous contactez le SAV pour renvoyer une bouilloire non ouverte reçue hier.'),
        [['Conseillère SAV', 'f'], ['Client', 'm']],
        [
          [0, 'Bonjour ! Vous souhaitez exercer votre droit de rétractation sur votre commande ?', 'Hello! Would you like to use your cooling-off right on your order?'],
          [1, {
            options: [
              'Oui, j’ai reçu le colis hier et je préfère finalement annuler sans motif.',
              'Oui, je l’ai fait tomber par terre ce matin.',
              'Oui, c’est une tasse personnalisée avec mon prénom.',
            ],
            explain: b('Within 14 days of delivery, non-custom goods can be returned with no reason needed.', 'Sous 14 jours après réception, un article non personnalisé peut être retourné sans motif.'),
          }],
          [0, 'Très bien, c’est dans le délai de 14 jours. Notez simplement que les frais de retour restent à votre charge.', 'Very well, that’s within the 14-day window. Just note that return shipping is at your expense.'],
          [1, 'C’est noté, merci ! Pouvez-vous m’envoyer l’adresse d’entrepôt par courriel ?', 'Got it, thanks! Could you email me the warehouse address?'],
        ],
      ),
      ord(
        P.order,
        'La garantie légale couvre les pannes pendant deux ans.',
        {
          tr: 'The statutory warranty covers breakdowns for two years.',
          extra: ['casse'],
          explain: b('La garantie légale + couvre les pannes + pendant deux ans.', 'La garantie légale + couvre les pannes + pendant deux ans.'),
        },
      ),
    ],
    [
      b('14-day rétractation starts on delivery (réception), not on order date.', 'Les 14 jours de rétractation partent de la réception du colis.'),
      b('à la charge de l’acheteur means the buyer pays return postage.', 'à la charge de l’acheteur signifie que le client paie les frais de retour.'),
      b('2-year legal warranty covers factory defects, not accidental breakage (casse).', 'La garantie de 2 ans couvre les pannes de fabrication, pas la casse accidentelle.'),
    ],
    [
      ['la rétractation', b('cooling-off withdrawal', 'droit d’annuler un achat')],
      ['à compter de', b('starting from', 'à partir de')],
      ['à la charge de', b('at the expense of', 'payé par')],
      ['la main-d’œuvre', b('labour / repair work', 'travail du technicien')],
    ],
  ),

  lesson(
    C,
    3,
    ['notice-and-cancellation-letters', 'lettres-de-preavis-et-resiliation'],
    b('Notice & cancellation letters', 'Lettres de préavis et résiliation'),
    b('Decode formal French termination letters, legal exemptions, and effective end dates.', 'Lire des lettres formelles de résiliation, motifs légitimes et dates de prise d’effet.'),
    [
      b('Read formal openers like Par la présente and conformément à l’article…', 'Comprendre les formules juridiques comme Par la présente et conformément à'),
      b('Spot penalty exemptions (sans frais de pénalité) with supporting proof (justificatif)', 'Repérer les motifs d’exonération (sans frais de pénalité) et le justificatif'),
      b('Write a concise, polite formal notice citing a contract number and effective date', 'Rédiger un court courrier de résiliation avec référence et date d’effet'),
    ],
    13,
    [
      culture(
        b('Why France relies on LRAR letters', 'Pourquoi la France utilise la LRAR'),
        b(
          'In France, cancelling a lease, gym membership, or insurance policy safely often requires a **LRAR** (*lettre recommandée avec accusé de réception* — registered letter with proof of delivery). The date the company **receives** the letter (**à compter de la réception**) starts the legal clock, so people keep the postal slip carefully.',
          'En France, résilier un bail, un abonnement ou une assurance passe souvent par une **LRAR** (*lettre recommandée avec accusé de réception*). C’est la date de **réception** par l’entreprise (**à compter de la réception**) qui fait foi juridiquement : on conserve toujours le récépissé postal.',
        ),
        {
          ex: [
            ['Par la présente, je résilie mon abonnement.', 'By this letter, I am cancelling my subscription.'],
            ['Vous trouverez ci-joint le justificatif de déménagement.', 'Please find attached proof of my move.'],
            ['La résiliation prend effet dès réception.', 'The cancellation takes effect upon receipt.'],
          ],
        },
      ),
      doc(
        NOTICE_LETTER,
        b('Why is the sender exempt from early-termination penalty fees?', 'Pourquoi l’expéditeur est-il dispensé des frais de pénalité ?'),
        [
          b('Because they moved abroad for work and attached proof.', 'Parce qu’il déménage à l’étranger pour le travail avec un justificatif.'),
          b('Because the contract started less than 14 days ago.', 'Parce que le contrat a été signé il y a moins de 14 jours.'),
          b('Because article 7 waives fees for every customer.', 'Parce que l’article 7 supprime les frais pour tous les clients.'),
          b('Because they never received the original contract.', 'Parce qu’il n’a jamais reçu le contrat initial.'),
        ],
        {
          explain: b('The letter cites « Ayant déménagé à l’étranger pour motif professionnel (justificatif joint) ».', 'Le courrier invoque un déménagement professionnel à l’étranger avec justificatif joint.'),
        },
      ),
      doc(
        NOTICE_LETTER,
        b('When does the cancellation take effect?', 'À quel moment la résiliation prend-elle effet ?'),
        [
          b('Upon receipt of the letter, and no later than November 30.', 'À la réception du courrier, et au plus tard le 30 novembre.'),
          b('Exactly two months after March 14, 2024.', 'Exactement deux mois après le 14 mars 2024.'),
          b('Only after the company sends a paper invoice.', 'Seulement après l’envoi d’une facture papier par l’entreprise.'),
          b('On the day the customer dropped it at the post office.', 'Le jour du dépôt à la poste, sans délai maximal.'),
        ],
        {
          explain: b('The text states: « prendra effet à compter de la réception de ce courrier, soit au plus tard le 30 novembre ».', 'La lettre précise : « à compter de la réception de ce courrier, soit au plus tard le 30 novembre ».'),
        },
      ),
      flash(
        b('Formal letter phrases', 'Formules de courrier formel'),
        [
          ['par la présente', b('hereby / by this letter', 'par ce courrier officiel')],
          ['résilier un contrat', b('to terminate / cancel a contract', 'mettre fin à un engagement')],
          ['souscrit le…', b('taken out / signed on…', 'signé à la date du…')],
          ['un justificatif', b('supporting document / proof', 'document officiel prouvant un fait')],
          ['prendre effet', b('to take effect', 'commencer à s’appliquer')],
        ],
      ),
      pairs(
        P.match,
        [
          ['conformément à', b('in accordance with', 'en respectant les règles de')],
          ['motif professionnel', b('work-related reason', 'raison liée à l’emploi')],
          ['frais de pénalité', b('penalty fees', 'somme demandée en cas de rupture')],
          ['salutations distinguées', b('yours faithfully (formal closing)', 'formule finale très soutenue')],
        ],
      ),
      gap(
        P.complete,
        'Par la ___, je souhaite ___ mon contrat conformément aux conditions générales.',
        [['présente'], ['résilier']],
        {
          choices: [
            ['présente', 'réception', 'pénalité'],
            ['résilier', 'souscrire', 'joindre'],
          ],
          explain: b('Formal opener: Par la présente, je souhaite résilier…', 'Formule classique : Par la présente, je souhaite résilier…'),
        },
      ),
      mc(
        P.meaning,
        [
          b('registered letter with acknowledgement of receipt', 'courrier recommandé dont la remise est signée'),
          b('regular postcard with no tracking', 'carte postale simple sans suivi'),
          b('email sent to customer billing', 'courriel envoyé au service comptable'),
          b('verbal phone call to an advisor', 'appel téléphonique à un conseiller'),
        ],
        {
          fr: 'une lettre recommandée avec accusé de réception',
          explain: b('LRAR gives legal proof of the exact date the recipient signed for the letter.', 'La LRAR fournit une preuve juridique de la date exacte de remise.'),
        },
      ),
      write(
        b('Draft a formal cancellation note', 'Rédigez un courrier bref de résiliation'),
        b('Write 35–60 words formally cancelling a subscription or lease. Include: contract/reference number, the verb résilier, the effective date, and a formal closing.', 'Écrivez 35 à 60 mots pour résilier formellement un abonnement ou un bail. Incluez : référence du contrat, le verbe résilier, la date d’effet et une formule de politesse soutenue.'),
        35,
        60,
        [
          b('Include contract or account reference', 'Citer la référence du contrat'),
          b('State the decision to résilier clearly', 'Exprimer clairement la décision de résilier'),
          b('Specify effective date and formal sign-off', 'Préciser la date d’effet et la formule de politesse'),
        ],
        'Madame, Monsieur, Par la présente, je vous informe de ma décision de résilier mon contrat n° 4521-A, conformément aux conditions générales. Cette résiliation prendra effet à compter du 31 octobre, avec justificatif ci-joint. Je vous prie d’agréer mes salutations distinguées.',
      ),
    ],
    [
      b('LRAR = registered post proving exact receipt date (à compter de la réception).', 'LRAR = recommandé avec preuve de date de réception.'),
      b('Par la présente + je vous informe de ma décision de résilier… is the classic B1/B2 opener.', 'Par la présente + je vous informe de ma décision de résilier… est l’ouverture officielle standard.'),
      b('Look for justificatif joint and sans frais de pénalité when checking exemption clauses.', 'Repérez justificatif joint et sans frais de pénalité pour les dispenses de frais.'),
    ],
    [
      ['résilier', b('to terminate / cancel', 'mettre fin à un contrat')],
      ['par la présente', b('hereby / herewith', 'par cette lettre')],
      ['un justificatif', b('supporting proof', 'pièce justificative')],
      ['prendre effet', b('to take effect', 'entrer en vigueur')],
    ],
  ),
];

export default lessons;
