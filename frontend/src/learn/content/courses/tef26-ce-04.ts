import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Everyday consumer documents make up a core block of TEF Reading A2 items: grocery and bookstore receipts, plumber invoices (HT vs TTC, TPS/TVQ), store return policies (refund vs store credit), appliance warranties, pharmacy dosage labels, and Hydro-Québec or mobile bills. This course trains you to catch exclusions, payment methods, and fine print in under 45 seconds.',
    'Les documents commerciaux du quotidien forment un bloc central du TEF Compréhension écrite A2 : tickets de caisse, factures d’artisan (HT/TTC, TPS/TVQ), conditions de retour (remboursement ou avoir), garanties d’appareils, étiquettes de pharmacie et factures d’énergie ou mobile. Ce cours vous apprend à repérer exclusions, modes de paiement et petites lignes en moins de 45 secondes.',
  ),
  outcomes: [
    b('Verify sub-totals, taxes (TPS/TVQ, TVA), discounts, and deposits on receipts and invoices', 'Vérifier sous-totaux, taxes (TPS/TVQ, TVA), remises et acomptes sur reçus et factures'),
    b('Separate full refunds from store credit, exchanges, and excluded sale items', 'Distinguer remboursement intégral, avoir, échange et exclusions sur les articles soldés'),
    b('Interpret warranty exclusions, storage limits, and pharmacy dosage warnings', 'Comprendre exclusions de garantie, règles de conservation et posologies médicales'),
    b('Distinguish automatic debits from manual payment deadlines on utility and phone bills', 'Distinguer prélèvement automatique et paiement manuel sur les factures d’électricité ou mobile'),
  ],
};

const DOC_RECEIPT_LIBRAIRIE: Doc = {
  look: 'receipt',
  title: b('Librairie Saint-Denis (Montréal) - Reçu #8841', 'Librairie Saint-Denis (Montréal) - Reçu #8841'),
  text: '2 romans de poche | 28,00 $\nCahier d’exercices | 14,50 $\nRabais carte membre (-10 %) | -4,25 $\nSous-total | 38,25 $\nTPS (5 %) + TVQ (9,975 %) | 5,73 $\nTotal payé par carte débit | 43,98 $\n\nMerci de conserver ce reçu pour tout échange sous 14 jours.',
};

const DOC_FACTURE_PLOMBIER: Doc = {
  look: 'receipt',
  title: b('Artisan Dupont Plomberie (Lyon) - Facture #2026-114', 'Artisan Dupont Plomberie (Lyon) - Facture #2026-114'),
  text: 'Frais de déplacement | 45,00 € HT\nMain-d’œuvre (1 h 30) | 90,00 € HT\nJoint et robinet de rechange | 25,00 € HT\nTotal HT | 160,00 €\nTVA (10 %) | 16,00 €\nTotal TTC à régler avant le 30/05 | 176,00 €\n\nRèglement par virement bancaire ou chèque uniquement.',
};

const DOC_RETOUR_VETEMENTS: Doc = {
  look: 'receipt',
  title: b('Boutique Boréal - Politique de retour', 'Boutique Boréal - Politique de retour'),
  text: 'CONDITIONS D’ÉCHANGE ET DE RETOUR\n• Articles à prix régulier : remboursement sur la carte d’origine dans les 30 jours avec ticket de caisse et étiquettes intactes.\n• Articles soldés : échange ou avoir en magasin uniquement sous 14 jours.\n• Maillots de bain et sous-vêtements : ni repris ni échangés pour des raisons d’hygiène.',
};

const DOC_GARANTIE_ELECTRO: Doc = {
  look: 'label',
  title: b('Certificat de garantie - Cafetière ExpressPro', 'Certificat de garantie - Cafetière ExpressPro'),
  text: 'Garantie constructeur : 2 ans pièces et main-d’œuvre à compter de la date d’achat.\nSont exclus de la garantie : la casse accidentelle (carafe en verre), l’entartrage dû au manque d’entretien, les joints usés et tout usage commercial.\nConservez impérativement la facture d’origine.',
};

const DOC_LABEL_YAOURT: Doc = {
  look: 'label',
  title: b('Ferme des Prés - Étiquette alimentaire', 'Ferme des Prés - Étiquette alimentaire'),
  text: 'Yaourt nature fermier - Pot familial 500 g\nIngrédients : lait entier pasteurisé, ferments lactiques.\nAllergène : lait. Peut contenir des traces de fruits à coque.\nÀ conserver au frais à +4 °C maximum.\nÀ consommer jusqu’au 22/10. Après ouverture, consommer dans les 48 h.',
};

const DOC_LABEL_SIROP: Doc = {
  look: 'label',
  title: b('Pharmacie Centrale - Notice du sirop TouxCalm', 'Pharmacie Centrale - Notice du sirop TouxCalm'),
  text: 'POSOLOGIE ADULTES (12 ans et plus) : 10 ml matin et soir pendant 5 jours maximum.\nNe pas dépasser la dose journalière indiquée.\nDéconseillé aux enfants de moins de 12 ans et aux femmes enceintes.\nConserver le flacon fermé au sec et à température ambiante (ne pas réfrigérer).',
};

const DOC_LABEL_LAINE: Doc = {
  look: 'label',
  title: b('Étiquette d’entretien textile - Pull Nordik', 'Étiquette d’entretien textile - Pull Nordik'),
  text: 'Composition : 100 % laine mérinos.\nLavage à la main à 30 °C maximum.\nNe pas utiliser d’eau de Javel. Séchage en tambour (sèche-linge) interdit : faire sécher à plat.\nRepassage doux sur l’envers.',
};

const DOC_FACTURE_HYDRO: Doc = {
  look: 'receipt',
  title: b('Hydro-Québec - Facture bimestrielle', 'Hydro-Québec - Facture bimestrielle'),
  text: 'Période facturée : 1er mars au 30 avril (relevé réel du compteur)\nConsommation : 1 420 kWh | 124,60 $\nSolde antérieur reporté | 0,00 $\nMontant total | 124,60 $\n\nMode de paiement : prélèvement automatique prévu sur votre compte le 18 mai. Ne pas envoyer de chèque.',
};

const DOC_FACTURE_MOBILE: Doc = {
  look: 'receipt',
  title: b('Opérateur HexaTel - Facture mensuelle', 'Opérateur HexaTel - Facture mensuelle'),
  text: 'Forfait mensuel 50 Go (appels/SMS illimités France) | 15,99 €\nAppels hors forfait (depuis l’étranger) | 8,40 €\nTotal TTC à régler avant le 25 juin | 24,39 €\n\nEn cas de retard de paiement, une majoration forfaitaire de 5,00 € sera appliquée.',
};

const DOC_NOTICE_CHAUFFAGE: Doc = {
  look: 'label',
  title: b('Notice de sécurité - Radiateur d’appoint 2000 W', 'Notice de sécurité - Radiateur d’appoint 2000 W'),
  text: 'CONSIGNES IMPORTANTES\nTension : 230 V. Usage intérieur uniquement.\nNe jamais couvrir l’appareil pendant son fonctionnement (risque d’incendie).\nToujours débrancher la prise avant tout nettoyage ou déplacement.',
};

const C = 'tef26-ce-04';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-04-l1-receipts-invoices-taxes', 'tef26-ce-04-l1-recus-factures-et-taxes'],
    b('Receipts, invoices & tax breakdowns', 'Reçus, factures et détail des taxes'),
    b('Read grocery receipts, artisan invoices, discounts, HT/TTC totals, and payment methods without calculation traps.', 'Lire sans erreur tickets de caisse, factures d’artisan, remises, totaux HT/TTC et modes de paiement.'),
    [
      b('Understand Québec sales taxes (TPS + TVQ) vs French VAT (HT / TVA / TTC)', 'Comprendre taxes canadiennes (TPS + TVQ) et TVA française (HT / TVA / TTC)'),
      b('Distinguish discounts (remise / rabais), deposits (acompte), and balance due (solde à payer)', 'Distinguer remise, acompte déjà versé et solde restant à payer'),
      b('Verify payment status ("déjà payé par carte") vs pending payment ("à régler avant le")', 'Distinguer un reçu déjà payé d’une facture à régler avant une échéance'),
    ],
    12,
    [
      exam(
        b('How TEF A2 tests bills and receipts', 'Factures et reçus au TEF A2'),
        b(
          'When TEF Reading prints a **receipt** or **invoice**, it almost never asks you to do hard arithmetic. Instead, it checks whether you see **what has already been paid**, **what extra fee raised the bill**, **which taxes are included**, and **how the remaining balance must be paid**.',
          'Quand le TEF affiche un **ticket de caisse** ou une **facture**, il ne demande presque jamais de calcul complexe. Il vérifie si vous voyez **ce qui est déjà réglé**, **quel supplément augmente le total**, **quelles taxes sont incluses** et **comment payer le reste**.',
        ),
      ),
      card(
        b('Billing vocabulary: Québec & Canada vs France', 'Lexique des factures : Canada et France'),
        b(
          'Commercial receipts use compact labels for price before tax, sales tax, and discounts:',
          'Les reçus et factures emploient des abréviations précises pour le prix avant taxe, les taxes et les rabais :',
        ),
        {
          table: {
            head: [b('Term', 'Terme'), b('Meaning', 'Sens exact')],
            rows: [
              ['Sous-total / Total HT', b('Subtotal / Pre-tax amount (Hors Taxes)', 'Montant avant ajout des taxes')],
              ['TPS + TVQ / TVA', b('Canadian federal+provincial tax / French VAT', 'Taxes ajoutées au montant hors taxe')],
              ['Total TTC', b('All taxes included (Toutes Taxes Comprises)', 'Prix final taxes comprises')],
              ['Remise / Rabais', b('Discount subtracted from price', 'Réduction déduite du prix initial')],
              ['Acompte / Solde dû', b('Deposit already paid / Balance still owed', 'Somme déjà versée / Reste à payer')],
            ],
          },
        },
      ),
      flash(
        b('Essential invoice & receipt vocabulary', 'Vocabulaire clé des factures et reçus'),
        [
          ['hors taxes (HT)', b('before tax / excluding tax', 'sans les taxes ajoutées')],
          ['toutes taxes comprises (TTC)', b('including all taxes', 'montant final taxes incluses')],
          ['une remise / un rabais', b('a discount', 'baisse de prix accordée')],
          ['un avoir', b('a store credit voucher', 'bon d’achat au lieu d’un remboursement')],
          ['le solde à régler', b('the remaining balance to pay', 'somme qui reste à payer')],
          ['la main-d’œuvre', b('labour cost (technician’s work hours)', 'coût du travail de l’artisan')],
        ],
      ),
      doc(
        DOC_RECEIPT_LIBRAIRIE,
        b('How much did the customer actually pay at the checkout, and how?', 'Combien le client a-t-il réellement payé à la caisse et par quel moyen ?'),
        [
          b('43,98 $ by debit card', '43,98 $ par carte de débit'),
          b('38,25 $ in cash', '38,25 $ en espèces'),
          b('42,50 $ by credit card', '42,50 $ par carte de crédit'),
          b('5,73 $ in store credit', '5,73 $ en avoir'),
        ],
        {
          explain: b('38,25 $ is the subtotal after the 10 % discount; adding 5,73 $ in TPS+TVQ gives 43,98 $ paid by debit card.', '38,25 $ est le sous-total après rabais ; avec 5,73 $ de taxes, le total payé par carte débit est 43,98 $.'),
        },
      ),
      doc(
        DOC_FACTURE_PLOMBIER,
        b('Which statement about Artisan Dupont’s invoice is accurate?', 'Quelle information sur cette facture de plombier est exacte ?'),
        [
          b('The client must pay 176,00 € including tax by bank transfer or cheque before May 30.', 'Le client doit payer 176,00 € TTC par virement ou chèque avant le 30 mai.'),
          b('The plumber accepts cash and bank cards only.', 'Le plombier accepte uniquement les espèces et la carte bancaire.'),
          b('Travel to the client’s home was free of charge.', 'Le déplacement de l’artisan était gratuit.'),
          b('The pre-tax amount (HT) is 176,00 € and 16,00 € must be added on top.', 'Le montant HT est de 176,00 € auxquels s’ajoutent 16,00 €.'),
        ],
        {
          explain: b('160,00 € HT + 16,00 € TVA = 176,00 € TTC due before 30/05 by transfer ("virement") or cheque. Travel cost 45 € HT.', '160 € HT + 16 € de TVA = 176 € TTC à régler avant le 30/05 par virement ou chèque.'),
        },
      ),
      sort(
        b('Sort each invoice line into Adds to the cost or Subtracts / Already paid.', 'Classez : Augmente le coût ou Réduit / Déjà payé.'),
        [b('Adds to the cost', 'Augmente le coût'), b('Subtracts / Already paid', 'Réduit / Déjà payé')],
        [
          ['Frais de déplacement', 0],
          ['Rabais carte membre (-10 %)', 1],
          ['TVA 10 % / TPS + TVQ', 0],
          ['Acompte déjà versé', 1],
          ['Main-d’œuvre (1 h 30)', 0],
          ['Remise fidélité (-5 €)', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['HT (hors taxes)', b('excluding sales tax / VAT', 'prix avant ajout de la taxe')],
          ['TTC (toutes taxes comprises)', b('total including all tax', 'prix final taxes comprises')],
          ['un acompte', b('a partial deposit paid in advance', 'somme versée d’avance à la commande')],
          ['un avoir', b('store credit voucher', 'somme utilisable uniquement dans le magasin')],
          ['un justificatif d’achat', b('proof of purchase (receipt/invoice)', 'ticket de caisse ou facture')],
        ],
      ),
      gap(
        P.completeText,
        'Après une ___ fidélité de 4,25 $, le ___ est de 38,25 $. Le montant final taxes incluses a été réglé par ___ bancaire.',
        [['remise'], ['sous-total'], ['carte']],
        {
          choices: [
            ['remise', 'facture', 'taxe'],
            ['sous-total', 'virement', 'avoir'],
            ['carte', 'pièce', 'remise'],
          ],
          explain: b('After a loyalty discount (remise), the subtotal (sous-total) is 38,25 $; paid by bank card (carte).', 'Après une remise, le sous-total est de 38,25 $ ; réglé par carte bancaire.'),
        },
      ),
      ord(
        P.order,
        'Le montant total toutes taxes comprises s’élève à cent euros.',
        {
          tr: b('The total amount including all taxes comes to one hundred euros.', 'Le montant total toutes taxes comprises s’élève à cent euros.'),
          extra: ['jamais'],
          explain: b('Le montant total toutes taxes comprises + s’élève à + cent euros.', 'Tournure formelle de facture : « Le montant total… s’élève à… ».'),
        },
      ),
      mc(
        P.read,
        [
          b('Yes, tip is not included, even though basic service is included.', 'Oui, le pourboire n’est pas compris, même si le service l’est.'),
          b('No, the guest is legally required to leave 15 % extra on top of taxes.', 'Non, la loi oblige à ajouter exactement 15 % en plus.'),
          b('Service is extra only on weekdays.', 'Le service est en supplément seulement en semaine.'),
          b('The restaurant refuses tips from customers.', 'Le restaurant interdit tout pourboire.'),
        ],
        {
          fr: 'Note au bas d’une addition de brasserie à Montréal : « Taxes non comprises. Service non inclus : le pourboire (15 % suggéré) reste à la discrétion du client. » À Paris, on lit souvent : « Prix nets, service compris. » Sur l’addition montréalaise, le client doit-il laisser quelque chose ?',
          explain: b('"À la discrétion du client" means leaving a tip is optional (customary in Québec, suggested 15 %, but at the customer’s discretion).', '« À la discrétion du client » signifie que le pourboire suggéré (15 %) n’est pas inclus et reste libre.'),
        },
      ),
      conj(
        'payer',
        b('Present tense (paying a bill or receipt)', 'Présent (payer une facture ou un achat)'),
        [
          ['je', 'paie'],
          ['tu', 'paies'],
          ['il / elle', 'paie'],
          ['nous', 'payons'],
          ['vous', 'payez'],
          ['ils / elles', 'paient'],
        ],
        {
          given: [0, 3],
          explain: b('Verbs in -ayer replace y with i before silent e (je paie, ils paient), keeping y before -ons / -ez (nous payons).', 'Les verbes en -ayer prennent i devant e muet (je paie, ils paient) et gardent y avec nous/vous (nous payons).'),
        },
      ),
    ],
    [
      b('Check whether a document is already paid ("Total payé par carte") or still owed ("À régler avant le").', 'Vérifiez si le document est déjà payé (« Total payé ») ou encore dû (« À régler avant le »).'),
      b('Separate pre-tax amounts (Sous-total / HT) from the final total (Total TTC / TPS + TVQ included).', 'Ne confondez pas le sous-total HT avec le montant final TTC / taxes incluses.'),
      b('Remember common payment modes: en espèces (cash), par carte, par virement (bank transfer), par chèque.', 'Retenez les modes de paiement : en espèces, par carte, par virement, par chèque.'),
      b('Read discounts (remise / rabais) and deposits (acompte) carefully: they lower what remains to pay.', 'Repérez remises et acomptes déjà versés : ils réduisent le reste à payer.'),
    ],
    [
      ['un ticket de caisse', b('a cash-register receipt', 'reçu papier remis après paiement')],
      ['la main-d’œuvre', b('labour charges', 'coût du travail effectué')],
      ['un virement bancaire', b('a bank transfer', 'paiement envoyé de compte à compte')],
      ['en espèces', b('in cash', 'en billets et pièces')],
      ['s’élever à', b('to amount to / total', 'atteindre un montant total de')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-04-l2-returns-warranties-exclusions', 'tef26-ce-04-l2-retours-garanties-et-exclusions'],
    b('Returns, warranties & exclusions', 'Retours, garanties et exclusions'),
    b('Navigate return windows, store-credit rules, and warranty fine print without missing excluded items.', 'Vérifier délais de retour, avoirs et exclusions cachées dans les bons de garantie et politiques de magasin.'),
    [
      b('Distinguish a money refund (remboursement) from a voucher (avoir) or exchange (échange)', 'Distinguer remboursement sur carte, avoir en magasin et simple échange'),
      b('Spot items excluded from returns ("ni repris ni échangés") and discounted-item limits', 'Repérer les articles « ni repris ni échangés » et les règles des articles soldés'),
      b('Separate manufacturer defects covered under warranty from excluded accidental damage', 'Séparer pannes couvertes par la garantie des exclusions (casse accidentelle, entretien)'),
    ],
    12,
    [
      trap(
        b('The "refund vs store credit" and "excluded items" trap', 'Le piège « remboursement ou avoir » et des exclusions'),
        b(
          'TEF questions on receipts and guarantees love asking: *Can Marc get his money back?* Look at the condition! Often regular-priced items get a **remboursement**, **articles soldés** only get an **échange ou avoir** (credit voucher, NO cash back!), and **casse accidentelle** or **manque d’entretien** voids a warranty.',
          'Sur les tickets et garanties au TEF, la question demande souvent : *Marc peut-il récupérer son argent ?* Regardez l’exception ! Souvent, les articles soldés donnent droit à un **échange ou avoir** (pas de remboursement !), et la **casse accidentelle** ou le **manque d’entretien** sont exclus de la garantie.',
        ),
      ),
      tip(
        b('Three questions for every return & warranty text', 'Trois questions pour tout texte de retour ou garantie'),
        b(
          '1. **How many days?** (14 days vs 30 days vs 2 years)\n2. **What compensation?** (remboursement en argent vs avoir vs réparation)\n3. **What is excluded?** (*sont exclus*, *ni repris ni échangés*, *à condition de conserver l’emballage / la facture*).',
          '1. **Quel délai ?** (14 jours, 30 jours, 2 ans)\n2. **Quelle solution ?** (remboursement, avoir, réparation)\n3. **Qu’est-ce qui est exclu ?** (*sont exclus*, *ni repris ni échangés*, *facture exigée*).',
        ),
      ),
      flash(
        b('Return & warranty terms', 'Mots des retours et garanties'),
        [
          ['un remboursement', b('a refund (money back)', 'restitution de la somme payée')],
          ['un avoir / bon d’achat', b('store credit', 'montant utilisable uniquement dans l’enseigne')],
          ['ni repris ni échangé', b('non-returnable / final sale', 'aucun retour ni échange possible')],
          ['pièces et main-d’œuvre', b('parts and labour', 'composants et travail du réparateur')],
          ['la casse accidentelle', b('accidental breakage / damage', 'choc ou chute causée par l’utilisateur')],
          ['faire jouer la garantie', b('to claim under the warranty', 'demander une réparation gratuite sous garantie')],
        ],
      ),
      doc(
        DOC_RETOUR_VETEMENTS,
        b('Julie bought a discounted jacket 10 days ago, still with tags and receipt. What can she get at the store?', 'Julie a acheté une veste soldée il y a 10 jours, avec étiquettes et ticket. Que peut-elle obtenir en magasin ?'),
        [
          b('An exchange or store credit voucher, but not a refund.', 'Un échange ou un avoir en magasin, mais pas un remboursement.'),
          b('A full cash or card refund within 30 days.', 'Un remboursement complet sur sa carte sous 30 jours.'),
          b('Nothing, because discounted jackets are never exchangeable.', 'Rien, car les vestes soldées ne sont jamais reprises.'),
          b('She has 30 days left to get a store credit.', 'Elle dispose encore de 30 jours pour obtenir un avoir.'),
        ],
        {
          explain: b('Under rule 2 ("Articles soldés"), within 14 days she qualifies for an exchange or store credit ("avoir"), NOT a cash/card refund.', 'Selon la règle sur les articles soldés, sous 14 jours elle peut obtenir un échange ou un avoir, pas un remboursement.'),
        },
      ),
      doc(
        DOC_GARANTIE_ELECTRO,
        b('Fourteen months after buying ExpressPro, the glass carafe falls off the counter and breaks. Does the warranty cover a replacement?', 'Quatorze mois après l’achat d’ExpressPro, la carafe en verre tombe et se casse. La garantie couvre-t-elle son remplacement ?'),
        [
          b('No, accidental breakage of the glass carafe is excluded.', 'Non, la casse accidentelle de la carafe en verre est exclue.'),
          b('Yes, because the 2-year warranty covers every single part.', 'Oui, car la garantie de 2 ans couvre toutes les pièces sans exception.'),
          b('Yes, if she paid with a credit card.', 'Oui, si elle a payé par carte bancaire.'),
          b('No, because the entire warranty only lasts 12 months.', 'Non, car la garantie totale ne dure que 12 mois.'),
        ],
        {
          explain: b('Even inside the 2-year period, "la casse accidentelle (carafe en verre)" is explicitly listed under exclusions.', 'Même dans le délai de 2 ans, « la casse accidentelle (carafe en verre) » figure dans les exclusions.'),
        },
      ),
      mc(
        P.read,
        [
          b('She cannot return it, because swimwear is neither taken back nor exchanged.', 'Elle ne peut pas le rendre, car les maillots ne sont ni repris ni échangés.'),
          b('She can exchange it for another size within 14 days.', 'Elle peut l’échanger contre une autre taille sous 14 jours.'),
          b('She gets a store credit if the tag is still on.', 'Elle reçoit un avoir si l’étiquette est intacte.'),
          b('She can return it only on weekdays.', 'Elle peut le rapporter uniquement en semaine.'),
        ],
        {
          fr: 'Selon DOC_RETOUR_VETEMENTS, Léa a acheté un maillot de bain au prix régulier hier (jamais porté, étiquette intacte). Peut-elle le rapporter pour changer de taille ?',
          explain: b('Rule 3 specifies that swimwear and underwear ("Maillots de bain et sous-vêtements") are never accepted back or exchanged for hygiene reasons.', 'Les maillots de bain et sous-vêtements ne sont ni repris ni échangés pour raisons d’hygiène.'),
        },
      ),
      gap(
        P.completeText,
        'Sans ticket de caisse, aucun ___ sur carte n’est possible. Si les étiquettes sont ___ , nous proposons un ___ valable six mois en magasin.',
        [['remboursement'], ['intactes'], ['avoir']],
        {
          choices: [
            ['remboursement', 'entretien', 'usage'],
            ['intactes', 'accidentelles', 'exclues'],
            ['avoir', 'ticket', 'déplacement'],
          ],
          explain: b('No refund (remboursement) without receipt; if tags are intact (intactes), store credit (avoir) is offered.', 'Pas de remboursement sans ticket ; si étiquettes intactes, un avoir est proposé.'),
        },
      ),
      sort(
        b('Sort each case into Covered / Returnable or Excluded according to the store & warranty rules.', 'Classez selon les deux documents : Couvert / Repris ou Exclu.'),
        [b('Covered / Returnable', 'Couvert / Repris'), b('Excluded', 'Exclu')],
        [
          ['Panne moteur après 10 mois (avec facture)', 0],
          ['Carafe cassée lors d’une chute', 1],
          ['Veste prix régulier rapportée après 12 jours', 0],
          ['Maillot de bain neuf à échanger', 1],
          ['Machine à café utilisée dans un restaurant', 1],
          ['Pull soldé échangé sous 8 jours avec ticket', 0],
        ],
      ),
      ord(
        P.order,
        'Les articles soldés ne sont ni repris ni échangés.',
        {
          tr: b('Discounted items are neither returnable nor exchangeable.', 'Les articles soldés ne sont ni repris ni échangés.'),
          extra: ['toujours'],
          explain: b('Standard consumer legal formula: ne sont + ni + participle 1 + ni + participle 2.', 'Formule classique des tickets : ne sont ni repris ni échangés.'),
        },
      ),
      pairs(
        P.match,
        [
          ['ni repris ni échangé', b('final sale, no returns', 'aucun retour ni échange admis')],
          ['à compter de', b('starting from (purchase date)', 'à partir de cette date')],
          ['sous réserve de', b('subject to (presenting receipt)', 'à condition de')],
          ['pièces et main-d’œuvre', b('parts and repair labour', 'composants et travail technique')],
          ['l’emballage d’origine', b('original box / packaging', 'boîte du produit lors de l’achat')],
        ],
      ),
      dict(
        'Conservez votre ticket de caisse pour faire jouer la garantie.',
        {
          voice: 'f',
          hint: b('Watch "Conservez" and "ticket de caisse".', 'Attention à « Conservez » et « ticket de caisse ».'),
        },
      ),
    ],
    [
      b('Compare the three outcomes: remboursement (money back) vs avoir (store credit) vs échange (swap).', 'Comparez les trois issues : remboursement (argent), avoir (bon d’achat) et échange.'),
      b('Discounted items ("articles soldés") frequently have a shorter return window (14 days) and no cash refund.', 'Les articles soldés ont souvent un délai réduit (14 jours) et aucun remboursement en argent.'),
      b('Read warranty exclusions ("sont exclus") carefully: accidental drops, neglect, wear-and-tear, commercial use.', 'Lisez la liste des exclusions : casse accidentelle, manque d’entretien, usure normale, usage commercial.'),
      b('"Ni repris ni échangés" applies strictly to excluded categories like swimwear or custom orders.', '« Ni repris ni échangés » signifie vente définitive sans aucune reprise.'),
    ],
    [
      ['un avoir', b('store credit voucher', 'bon utilisable dans le même magasin')],
      ['l’entartrage (m.)', b('limescale buildup', 'dépôt de calcaire dans un appareil')],
      ['intact(e)', b('intact / undamaged', 'non abîmé, jamais coupé')],
      ['un usage commercial', b('commercial / business use', 'utilisation professionnelle, pas privée')],
      ['à compter de', b('effective from (a date)', 'à partir de')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-04-l3-food-pharma-product-labels', 'tef26-ce-04-l3-etiquettes-aliments-et-pharmacie'],
    b('Food, pharmacy & clothing labels', 'Étiquettes alimentaires, pharmacie et linge'),
    b('Read expiry rules, allergy warnings, medicine dosages, and care labels accurately under exam timing.', 'Lire vite dates limites, allergènes, posologies de pharmacie et consignes de lavage textile.'),
    [
      b('Separate storage deadlines before opening from shelf life after opening ("après ouverture : 48 h")', 'Distinguer la date limite avant ouverture et la durée après ouverture (« 48 h »)'),
      b('Follow pharmacy dosage limits, age restrictions, and storage temperature warnings', 'Vérifier posologie, âge minimum et température de conservation sur un sirop médical'),
      b('Decode care labels on clothing (hand wash, dry flat, no bleach, no tumble dryer)', 'Décoder les consignes textiles (lavage main, séchage à plat, sans Javel, pas de sèche-linge)'),
    ],
    13,
    [
      exam(
        b('Reading product & pharmacy labels under 45 seconds', 'Lire les étiquettes produits en moins de 45 secondes'),
        b(
          'TEF A2 label questions test precision on **safety limits**: **1) Temperature** (cold vs room temperature), **2) After-opening clock** (e.g., eat within 48 hours even if the printed date is next week!), **3) Who should NOT take a medicine** (*déconseillé aux moins de 12 ans*), and **4) Forbidden cleaning steps**.',
          'Les questions sur les étiquettes vérifient des **limites de sécurité** : **1) température** (froid ou ambiante), **2) durée après ouverture** (48 h même si la date du pot est plus loin !), **3) contre-indications** (*déconseillé aux moins de 12 ans*), **4) entretiens interdits**.',
        ),
      ),
      doc(
        DOC_LABEL_YAOURT,
        b('It is October 15 and the yogurt pot was opened two days ago on October 12 (72 hours ago). Should you eat it?', 'Nous sommes le 15 octobre et le yaourt a été ouvert il y a trois jours le 12 octobre (72 h). Peut-on le consommer ?'),
        [
          b('No, because once opened it must be eaten within 48 hours.', 'Non, car après ouverture il faut le consommer dans les 48 heures.'),
          b('Yes, because October 22 has not arrived yet.', 'Oui, car le 22 octobre n’est pas encore passé.'),
          b('Yes, if it does not contain nuts.', 'Oui, s’il ne contient pas de fruits à coque.'),
          b('Only if it was kept at room temperature.', 'Uniquement s’il est resté à température ambiante.'),
        ],
        {
          timer: 40,
          explain: b('October 22 applies ONLY while sealed. Once opened ("Après ouverture"), the 48-hour rule takes over, so after 72 h it is past safe use!', 'La date du 22/10 vaut avant ouverture ; après ouverture, le délai passe à 48 h maximum.'),
        },
      ),
      doc(
        DOC_LABEL_SIROP,
        b('Where should you store this cough syrup, and who cannot take it?', 'Où ranger ce sirop contre la toux et qui ne doit pas en prendre ?'),
        [
          b('Store in a dry place at room temperature; not recommended for children under 12 and pregnant women.', 'Au sec à température ambiante ; déconseillé aux moins de 12 ans et aux femmes enceintes.'),
          b('Keep inside the fridge; safe for children aged 8 and up.', 'Au réfrigérateur ; adapté dès l’âge de 8 ans.'),
          b('Keep at room temperature; take 10 ml four times a day for two weeks.', 'À température ambiante ; 10 ml quatre fois par jour pendant deux semaines.'),
          b('Put in the fridge and double the dose if cough continues.', 'Mettre au frigo et doubler la dose si la toux continue.'),
        ],
        {
          timer: 45,
          explain: b('The label explicitly says "à température ambiante (ne pas réfrigérer)" and "déconseillé aux enfants de moins de 12 ans et aux femmes enceintes".', 'L’étiquette précise « à température ambiante (ne pas réfrigérer) » et « déconseillé aux moins de 12 ans et femmes enceintes ».'),
        },
      ),
      doc(
        DOC_LABEL_LAINE,
        b('How should you wash and dry this merino wool sweater?', 'Comment faut-il laver et sécher ce pull en laine mérinos ?'),
        [
          b('Hand wash at 30 °C max, no bleach, and lay flat to dry (no machine dryer).', 'Laver à la main à 30 °C maximum, sans eau de Javel, et sécher à plat sans sèche-linge.'),
          b('Machine wash at 60 °C and put in the tumble dryer.', 'Laver en machine à 60 °C et passer au sèche-linge.'),
          b('Hand wash, add bleach for stains, and hang to dry.', 'Laver à la main avec de l’eau de Javel et suspendre.'),
          b('Iron directly on the front at high heat.', 'Repasser à forte chaleur sur l’endroit.'),
        ],
        {
          timer: 40,
          explain: b('Hand wash at <= 30 °C, no bleach ("Ne pas utiliser d’eau de Javel"), flat dry only ("sèche-linge interdit"), gentle iron inside out ("sur l’envers").', 'Lavage main à 30 °C max, sans Javel, séchage à plat interdit en machine, repassage doux sur l’envers.'),
        },
      ),
      dlg(
        b('Checking dosage at the pharmacy counter', 'Vérifier la posologie au comptoir de la pharmacie'),
        b('You ask the pharmacist a practical check about the cough syrup label (DOC_LABEL_SIROP).', 'Vous demandez une précision pratique à la pharmacienne à propos de l’étiquette du sirop TouxCalm.'),
        [['Client', 'm'], ['Pharmacienne', 'f']],
        [
          [0, 'Bonjour madame, j’ai lu l’étiquette de ce sirop : 10 ml matin et soir pendant 5 jours pour un adulte. Est-ce que mon fils de 10 ans peut en prendre une demi-dose ?', 'Hello madam, I read the label: 10 ml morning and evening for 5 days for an adult. Can my 10-year-old son take half a dose?'],
          [1, 'Ah non, attention ! Il est déconseillé aux enfants de moins de 12 ans, même à petite dose.', 'Oh no, be careful! It is not recommended for children under 12, even at a small dose.'],
          [0, {
            options: [
              'D’accord, merci de la précision ! Et pour moi, je dois le ranger dans un placard au sec, pas au frigo ?',
              'Compris, je vais lui donner 5 ml le soir seulement alors.',
              'Très bien, et je le mets au réfrigérateur dès ce soir.',
            ],
            explain: b('The label forbids giving it under age 12 and says "au sec à température ambiante (ne pas réfrigérer)".', 'Contre-indiqué avant 12 ans et conservation « au sec à température ambiante (ne pas réfrigérer) ».'),
          }],
          [1, 'Exactement, dans une armoire sèche à température ambiante, et voici un sirop adapté pour votre fils.', 'Exactly, in a dry cabinet at room temperature, and here is a suitable syrup for your son.'],
        ],
      ),
      dict(
        'À consommer dans les quarante-huit heures après ouverture.',
        {
          voice: 'f2',
          hint: b('Hyphenate "quarante-huit" and plural "heures".', 'Trait d’union dans « quarante-huit » et -s à « heures ».'),
        },
      ),
      gap(
        P.completeText,
        'Ne pas ___ la dose indiquée sur le flacon. Ce sirop est ___ aux moins de 12 ans et doit rester à température ___ .',
        [['dépasser'], ['déconseillé'], ['ambiante']],
        {
          choices: [
            ['dépasser', 'laver', 'ouvrir'],
            ['déconseillé', 'pasteurisé', 'repassé'],
            ['ambiante', 'fermière', 'accidentelle'],
          ],
          explain: b('Dépasser la dose (exceed the dose), déconseillé (not advised for), température ambiante (room temperature).', 'Ne pas dépasser la dose, déconseillé aux moins de 12 ans, température ambiante.'),
        },
      ),
      sort(
        b('Sort each label line into Storage / Care or Safety / Allergy warning.', 'Classez : Conservation / Entretien ou Sécurité / Allergène.'),
        [b('Storage / Care', 'Conservation / Entretien'), b('Safety / Allergy warning', 'Sécurité / Allergène')],
        [
          ['Conserver à +4 °C maximum', 0],
          ['Peut contenir des traces de fruits à coque', 1],
          ['Séchage à plat sur serviette', 0],
          ['Déconseillé aux femmes enceintes', 1],
          ['Repassage doux sur l’envers', 0],
          ['Ne pas dépasser la dose indiquée', 1],
        ],
      ),
      ord(
        P.order,
        'Ce médicament est déconseillé aux enfants de moins de douze ans.',
        {
          tr: b('This medicine is not recommended for children under twelve.', 'Ce médicament est déconseillé aux enfants de moins de douze ans.'),
          extra: ['toujours'],
          explain: b('Ce médicament est déconseillé + aux enfants + de moins de douze ans.', 'Formule pharmaceutique standard : être déconseillé à + tranche d’âge.'),
        },
      ),
      pairs(
        P.match,
        [
          ['la posologie', b('dosage instructions', 'quantité et fréquence de prise d’un médicament')],
          ['à température ambiante', b('at room temperature', 'sans mettre au frigo ni au soleil')],
          ['traces de fruits à coque', b('may contain traces of nuts', 'risque allergène (amandes, noisettes…)')],
          ['sur l’envers', b('inside out (when ironing/washing)', 'face intérieure du vêtement')],
          ['sécher à plat', b('dry flat (not hung up)', 'poser horizontalement pour sécher')],
        ],
      ),
      say(
        'Est-ce que je peux prendre ce sirop le matin avant de conduire ?',
        b('Can I take this syrup in the morning before driving?', 'Est-ce que je peux prendre ce sirop le matin avant de conduire ?'),
        { tip: b('Keep a clear link between "est-ce que" and "je peux".', 'Enchaînez naturellement « Est-ce que je peux prendre… ».') },
      ),
    ],
    [
      b('Food labels have TWO clocks: sealed expiry ("avant le…") AND post-opening window ("après ouverture : 48 h").', 'Une étiquette alimentaire a DEUX délais : date avant ouverture ET durée après ouverture (« 48 h »).'),
      b('Check pharmacy warnings carefully: temperature (au frais vs ambiante), age cutoff, pregnancy, and max days.', 'Sur les notices médicales, vérifiez température, âge minimal, grossesse et durée maximale.'),
      b('Recognise common care label phrases: lavage à la main, eau de Javel (bleach), sèche-linge (dryer), sur l’envers.', 'Retenez les termes textiles : lavage à la main, eau de Javel, sèche-linge / tambour, sur l’envers.'),
      b('"Traces de fruits à coque" warns people with nut allergies of possible cross-contact.', '« Traces de fruits à coque » signale un risque d’allergie aux noix, amandes ou noisettes.'),
    ],
    [
      ['la posologie', b('recommended medical dosage', 'mode de prise et quantité d’un médicament')],
      ['les fruits à coque', b('tree nuts (almonds, walnuts, hazelnuts)', 'noix, noisettes, amandes, pistaches')],
      ['l’eau de Javel', b('household bleach', 'produit blanchissant et désinfectant')],
      ['le sèche-linge / tambour', b('tumble dryer', 'appareil électrique pour sécher le linge')],
      ['sur l’envers', b('inside out', 'côté intérieur d’un vêtement')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-04-l4-utility-telecom-bills', 'tef26-ce-04-l4-factures-energie-et-telephone'],
    b('Utility bills, telecoms & safety notices', 'Factures d’énergie, mobile et notices'),
    b('Interpret electricity and mobile statements, automatic debits, out-of-bundle fees, and appliance warnings.', 'Décrypter factures d’électricité ou de téléphonie, prélèvements automatiques, hors-forfait et consignes électriques.'),
    [
      b('Recognise when NO manual action is required because of automatic debit ("prélèvement automatique")', 'Savoir quand aucune démarche n’est requise grâce au prélèvement automatique'),
      b('Identify why a telecom bill is higher than the monthly plan ("appels hors forfait")', 'Repérer la cause d’un dépassement de facture téléphonique (« appels hors forfait »)'),
      b('Catch late-payment penalties ("majoration") and meter reading types ("relevé réel" vs estimation)', 'Repérer pénalités de retard et distinction entre relevé réel et estimation'),
    ],
    13,
    [
      card(
        b('Reading utility and phone statements', 'Lire les factures d’énergie et de téléphonie'),
        b(
          'Bills from **Hydro-Québec**, **EDF**, or mobile providers distinguish:\n• **Consommation réelle vs estimée**: billed from an actual meter reading or an estimate.\n• **Prélèvement automatique**: money is withdrawn automatically on the date shown (**ne pas envoyer de chèque**!).\n• **Hors forfait**: calls, texts, or data outside your plan that raise the normal monthly price.\n• **Majoration**: late fee added after the due date (**échéance**).',
          'Les factures d’électricité ou de téléphone distinguent :\n• **Consommation réelle / estimée** : calculée sur votre vrai compteur ou par estimation.\n• **Prélèvement automatique** : la somme est retirée seule à la date prévue (**ne pas envoyer de chèque** !).\n• **Hors forfait** : communications non comprises dans l’abonnement qui font monter la facture.\n• **Majoration** : pénalité ajoutée après l’**échéance**.',
        ),
      ),
      flash(
        b('Utility & telecom billing vocabulary', 'Vocabulaire des factures d’énergie et téléphone'),
        [
          ['un prélèvement automatique', b('automatic direct debit', 'paiement retiré automatiquement du compte')],
          ['l’échéance (f.)', b('the payment due date', 'date limite pour payer sans pénalité')],
          ['un relevé de compteur', b('a meter reading', 'mesure de l’électricité ou de l’eau consommée')],
          ['une majoration', b('a surcharge / late fee', 'augmentation appliquée en cas de retard')],
          ['hors forfait', b('out-of-plan / extra charges', 'consommation facturée en plus du forfait')],
          ['résilier sans frais', b('to cancel without penalty', 'arrêter un contrat gratuitement')],
        ],
      ),
      doc(
        DOC_FACTURE_HYDRO,
        b('What should the Hydro-Québec customer do upon receiving this bill?', 'Que doit faire le client d’Hydro-Québec en recevant cette facture ?'),
        [
          b('Ensure 124,60 $ is in his bank account by May 18; no cheque should be sent.', 'Vérifier qu’il a 124,60 $ sur son compte pour le 18 mai, sans envoyer de chèque.'),
          b('Mail a cheque for 124,60 $ immediately so his power is not cut.', 'Envoyer un chèque de 124,60 $ par la poste tout de suite.'),
          b('Pay an unpaid previous balance on top of 124,60 $.', 'Ajouter un solde antérieur impayé aux 124,60 $.'),
          b('Wait for someone to visit and read the meter because it is only an estimate.', 'Attendre un passage car la somme n’est qu’une estimation.'),
        ],
        {
          timer: 45,
          explain: b('"Prélèvement automatique prévu sur votre compte le 18 mai. Ne pas envoyer de chèque." Previous balance is 0,00 $ and reading is actual ("relevé réel").', 'Le montant est prélevé automatiquement le 18 mai (ne pas envoyer de chèque), le solde antérieur est nul et le relevé est réel.'),
        },
      ),
      doc(
        DOC_FACTURE_MOBILE,
        b('Why is this month’s HexaTel mobile bill 24,39 € instead of 15,99 €?', 'Pourquoi la facture HexaTel de ce mois est-elle de 24,39 € au lieu de 15,99 € ?'),
        [
          b('Because the subscriber made 8,40 € worth of out-of-plan calls while abroad.', 'Parce que l’abonné a passé pour 8,40 € d’appels hors forfait depuis l’étranger.'),
          b('Because a 5,00 € late fee is already included in 24,39 €.', 'Parce qu’une majoration de retard de 5,00 € est déjà incluse dans les 24,39 €.'),
          b('Because HexaTel raised the 50 Go base plan to 24,39 € permanently.', 'Parce que HexaTel a augmenté définitivement le tarif de base à 24,39 €.'),
          b('Because taxes were forgotten last month.', 'Parce que les taxes avaient été oubliées le mois précédent.'),
        ],
        {
          timer: 45,
          explain: b('15,99 € plan + 8,40 € out-of-plan calls abroad = 24,39 €. The 5 € surcharge only applies IF paid after June 25.', 'Forfait 15,99 € + appels hors forfait depuis l’étranger 8,40 € = 24,39 € ; les 5 € ne s’appliquent qu’en cas de retard.'),
        },
      ),
      doc(
        DOC_NOTICE_CHAUFFAGE,
        b('Which action creates a fire hazard according to the heater’s safety label?', 'Quelle action présente un risque d’incendie selon la notice du radiateur ?'),
        [
          b('Drying towels or placing clothing over the heater while it is running', 'Faire sécher des serviettes ou couvrir l’appareil quand il fonctionne'),
          b('Unplugging the cord before wiping dust off the exterior', 'Débrancher la prise avant de nettoyer la poussière'),
          b('Using the heater inside a living room', 'Utiliser le radiateur à l’intérieur du salon'),
          b('Plugging it into a 230 V indoor outlet', 'Le brancher sur une prise intérieure de 230 V'),
        ],
        {
          timer: 40,
          explain: b('"Ne jamais couvrir l’appareil pendant son fonctionnement (risque d’incendie)." Placing fabric over it covers the heater.', '« Ne jamais couvrir l’appareil pendant son fonctionnement (risque d’incendie) » interdit de poser du linge dessus.'),
        },
      ),
      mc(
        P.read,
        [
          b('To prevent double payment when an automatic debit is already scheduled.', 'Pour éviter un double paiement alors qu’un prélèvement automatique est prévu.'),
          b('Because cheques are permanently illegal in Québec.', 'Parce que les chèques sont interdits partout au Québec.'),
          b('Because the customer owes 0,00 $ this month.', 'Parce que le client ne doit rien ce mois-ci.'),
          b('Because the bank account has been closed.', 'Parce que le compte bancaire est fermé.'),
        ],
        {
          fr: 'Pourquoi Hydro-Québec écrit-il « Ne pas envoyer de chèque » au bas de DOC_FACTURE_HYDRO ?',
          explain: b('Because 124,60 $ will already be taken automatically by direct debit on May 18 ("prélèvement automatique").', 'La somme de 124,60 $ sera déjà prélevée automatiquement le 18 mai : envoyer un chèque paierait deux fois.'),
        },
      ),
      dict(
        'Le montant sera prélevé automatiquement sur votre compte le dix-huit mai.',
        {
          voice: 'm',
          hint: b('Watch "prélevé" (masculine singular agreeing with montant) and "dix-huit".', 'Attention à l’accord « prélevé » et au trait d’union de « dix-huit ».'),
        },
      ),
      gap(
        P.completeText,
        'Cette facture repose sur votre consommation ___ . Comme vous avez choisi le ___ automatique, vous évitez toute pénalité de ___ .',
        [['réelle'], ['prélèvement'], ['retard']],
        {
          choices: [
            ['réelle', 'accidentelle', 'étrangère'],
            ['prélèvement', 'compteur', 'forfait'],
            ['retard', 'chèque', 'virement'],
          ],
          explain: b('Consommation réelle (actual consumption), prélèvement automatique (auto-debit), pénalité de retard (late fee).', 'Consommation réelle, prélèvement automatique, pénalité de retard.'),
        },
      ),
      ord(
        P.order,
        'Cette facture inclut des appels passés hors forfait.',
        {
          tr: b('This bill includes out-of-plan calls.', 'Cette facture inclut des appels passés hors forfait.'),
          extra: ['gratuits'],
          explain: b('Cette facture inclut + des appels passés + hors forfait.', 'Ordre simple : sujet + verbe + objet + locution adverbiale.'),
        },
      ),
      conj(
        'rembourser',
        b('Present tense (refunding an overcharge or return)', 'Présent (rembourser un client ou un trop-perçu)'),
        [
          ['je', 'rembourse'],
          ['tu', 'rembourses'],
          ['il / elle', 'rembourse'],
          ['nous', 'remboursons'],
          ['vous', 'remboursez'],
          ['ils / elles', 'remboursent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: le magasin rembourse, nous remboursons sous cinq jours.', 'Verbe régulier en -er très fréquent dans les réponses commerciales : il rembourse, nous remboursons.'),
        },
      ),
      tip(
        b('Spot "à régler avant le…" vs "sera prélevé automatiquement"', 'Distinguez « à régler avant le… » et « sera prélevé automatiquement »'),
        b(
          'Always check the payment line at the bottom of a bill: **à régler avant le 25 juin** means **YOU must send the money** (or risk a *majoration*), whereas **sera prélevé automatiquement** means **your bank transfers it automatically**!',
          'Lisez toujours la ligne de paiement en bas de facture : **à régler avant le 25 juin** oblige le client à **payer lui-même** (sous peine de *majoration*), alors que **sera prélevé automatiquement** signifie que **tout se paie sans action de sa part** !',
        ),
      ),
    ],
    [
      b('"Prélèvement automatique" means automatic bank withdrawal: do not mail a cheque or pay twice.', '« Prélèvement automatique » signifie débit automatique : il ne faut ni envoyer de chèque ni payer une seconde fois.'),
      b('"À régler avant le…" means manual payment is still due by that deadline to avoid a surcharge (majoration).', '« À régler avant le… » exige un paiement manuel avant la date limite pour éviter une majoration.'),
      b('On mobile bills, "hors forfait" flags extra usage (roaming, international calls) billed above the base plan.', 'Sur une facture mobile, « hors forfait » signale les frais supplémentaires hors abonnement.'),
      b('Appliance labels pair clear prohibitions ("Ne jamais couvrir") with safety triggers ("avant tout nettoyage").', 'Les notices électriques combinent interdictions nettes (« Ne jamais couvrir ») et précautions (« débrancher avant… »).'),
    ],
    [
      ['bimestriel(le)', b('every two months', 'qui revient tous les deux mois')],
      ['un relevé réel', b('an actual meter reading', 'mesure exacte relevée sur le compteur')],
      ['hors forfait', b('outside the included plan / roaming extra', 'facturé en plus de l’abonnement')],
      ['une majoration', b('a late penalty / surcharge', 'supplément appliqué après l’échéance')],
      ['un appareil d’appoint', b('a portable / auxiliary appliance', 'équipement complémentaire mobile')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-04-l5-devoir-note-tef', 'tef26-ce-04-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Bills & Labels', 'Devoir noté type TEF : factures et étiquettes'),
    b('Complete a timed TEF A2 assessment across grocery receipts, hotel invoices, warranties, food jars, hardware returns, and a capstone repair bill.', 'Réussir une évaluation chronométrée type TEF sur ticket d’épicerie, facture d’hôtel, garanties, conserves, retours et facture finale de réparation.'),
    [
      b('Solve 8 timed TEF A2 commercial and label questions cleanly under 45 seconds each', 'Résoudre 8 questions chronométrées de CE A2 en moins de 45 secondes chacune'),
      b('Subtract deposits and apply exclusions accurately on bills and hardware returns', 'Déduire acomptes et appliquer exclusions sur factures d’hôtel et bons de retour'),
      b('Combine discount calculations, deposit deductions, and partial warranty terms on the capstone invoice', 'Croiser remise, acompte versé et garantie partielle sur la facture de synthèse'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Bills, Receipts, Guarantees & Labels', 'Devoir noté type TEF : factures, reçus, garanties et étiquettes'),
        b(
          '**TEF A2 Exam Assignment**: Check **payment method**, **subtracted deposits (acompte)**, **warranty duration differences** (hardware vs battery!), **opening-date storage shifts**, and **custom-cut exclusions**. Zero penalty on TEF 2026: verify every clue and answer every step.',
          '**Consignes du devoir TEF A2** : vérifiez **mode de paiement**, **acompte déduit**, **durées de garantie différentes** (appareil et batterie !), **conservation après ouverture** et **exclusions sur mesure**. Aucun point négatif au TEF 2026 : répondez à chaque question.',
        ),
      ),
      doc(
        {
          look: 'receipt',
          title: b('Épicerie du Marché (Bordeaux) - Ticket de caisse', 'Épicerie du Marché (Bordeaux) - Ticket de caisse'),
          text: 'Panier de fruits de saison | 12,40 €\nCafé moulu (2 paquets) | 9,80 €\nRemise carte fidélité | -2,00 €\nTotal payé en espèces | 20,20 €\nDont TVA incluse : 1,10 €',
        },
        b('Which statement is true about this grocery receipt?', 'Quelle information sur ce ticket d’épicerie est vraie ?'),
        [
          b('The 1,10 € tax is already included in the 20,20 € paid in cash.', 'La TVA de 1,10 € est déjà comprise dans les 20,20 € payés en espèces.'),
          b('The customer must add 1,10 € on top of 20,20 €.', 'Le client doit encore ajouter 1,10 € aux 20,20 €.'),
          b('Only one packet of coffee was purchased for 9,80 €.', 'Un seul paquet de café a été acheté pour 9,80 €.'),
          b('Payment was made by contactless bank card.', 'Le règlement a été effectué par carte bancaire.'),
        ],
        {
          timer: 45,
          explain: b('"Dont TVA incluse : 1,10 €" means VAT is already inside 20,20 €, and "en espèces" means paid in cash.', '« Dont TVA incluse » précise que 1,10 € est déjà compris dans les 20,20 € payés en espèces.'),
        },
      ),
      doc(
        {
          look: 'receipt',
          title: b('Hôtel Rideau (Ottawa) - Note de séjour', 'Hôtel Rideau (Ottawa) - Note de séjour'),
          text: '2 nuits chambre double | 320,00 $\nPetits-déjeuners (non inclus dans le forfait) | 36,00 $\nAcompte versé à la réservation | -100,00 $\nReste à payer au départ | 256,00 $',
        },
        b('Why does the guest still owe 256,00 $ at checkout?', 'Pourquoi le client doit-il encore payer 256,00 $ au départ ?'),
        [
          b('Because breakfast cost 36 $ extra and a 100 $ deposit had already been deducted.', 'Parce que les petits-déjeuners coûtent 36 $ en plus et qu’un acompte de 100 $ a été déduit.'),
          b('Because the 100 $ deposit was added as a late fee.', 'Parce que l’acompte de 100 $ a été ajouté comme pénalité.'),
          b('Because breakfast was free in the room package.', 'Parce que le petit-déjeuner était compris gratuitement.'),
          b('Because the guest stayed three nights instead of two.', 'Parce que le client a dormi trois nuits au lieu de deux.'),
        ],
        {
          timer: 45,
          explain: b('320 $ room + 36 $ breakfasts (not included) = 356 $, minus 100 $ booking deposit ("acompte") = 256 $ remaining.', '320 $ + 36 $ de petits-déjeuners non inclus = 356 $, moins 100 $ d’acompte déjà versé = 256 $ restants.'),
        },
      ),
      doc(
        {
          look: 'label',
          title: b('Garantie constructeur - Ordinateur ProBook', 'Garantie constructeur - Ordinateur ProBook'),
          text: 'Garantie légale et commerciale : 24 mois sur le matériel informatique.\nAttention : la batterie interne est garantie 12 mois uniquement.\nToute ouverture ou réparation du boîtier par un atelier non agréé annule immédiatement la garantie.',
        },
        b('A laptop’s battery dies after 16 months. What happens?', 'La batterie de l’ordinateur ne fonctionne plus après 16 mois. Que se passe-t-il ?'),
        [
          b('The battery is no longer covered, as its warranty lasted 12 months only.', 'La batterie n’est plus couverte, car sa garantie ne durait que 12 mois.'),
          b('The battery is replaced free under the 24-month warranty.', 'La batterie est remplacée gratuitement sous la garantie de 24 mois.'),
          b('She may ask any non-authorized repair shop to replace it without losing hardware coverage.', 'Un atelier non agréé peut l’ouvrir sans annuler la garantie du matériel.'),
          b('The 24-month hardware warranty never covers anything.', 'La garantie de 24 mois ne couvre aucune panne matérielle.'),
        ],
        {
          timer: 45,
          explain: b('Hardware is covered 24 months, yet "la batterie interne est garantie 12 mois uniquement" excludes month 16!', 'Le matériel est garanti 24 mois, mais la batterie seulement 12 mois ; à 16 mois elle n’est plus couverte.'),
        },
      ),
      doc(
        {
          look: 'label',
          title: b('Conserverie du Sud - Sauce tomate basilic', 'Conserverie du Sud - Sauce tomate basilic'),
          text: 'Ingrédients 100 % naturels, sans conservateurs ni colorants.\nAvant ouverture : conserver dans un placard à l’abri de la chaleur et de la lumière.\nAprès ouverture : garder au réfrigérateur et consommer dans les 3 jours.',
        },
        b('How should you store an UNOPENED jar of this tomato sauce?', 'Comment faut-il conserver un bocal NON OUVERT de cette sauce tomate ?'),
        [
          b('In a cupboard away from heat and direct light', 'Dans un placard à l’abri de la chaleur et de la lumière'),
          b('Inside the freezer at -18 °C', 'Au congélateur à -18 °C'),
          b('Strictly inside the refrigerator for up to 3 days', 'Obligatoirement au réfrigérateur pendant 3 jours max'),
          b('On a sunny windowsill before opening', 'Près d’une fenêtre au soleil avant ouverture'),
        ],
        {
          timer: 40,
          explain: b('Refrigeration + 3-day rule apply AFTER opening ("Après ouverture"). Unopened ("Avant ouverture"), keep in a cool dark cupboard.', 'Avant ouverture, on garde le bocal dans un placard à l’abri de la chaleur et de la lumière ; le frigo et les 3 jours valent après ouverture.'),
        },
      ),
      doc(
        {
          look: 'receipt',
          title: b('BricoPlus - Bon de retour et échanges', 'BricoPlus - Bon de retour et échanges'),
          text: 'Retour accepté sous 60 jours avec ticket original et produit dans son emballage non ouvert.\nException : les planches de bois découpées sur mesure et la peinture teintée à la demande ne sont ni reprises ni remboursées.',
        },
        b('Which item CANNOT be returned to BricoPlus, even after just two days with the receipt?', 'Quel article NE PEUT PAS être rapporté chez BricoPlus, même après deux jours avec le ticket ?'),
        [
          b('Wooden boards cut to custom measurements in the store', 'Des planches de bois découpées sur mesure en magasin'),
          b('An unopened box of standard screws bought yesterday', 'Une boîte de vis standard non ouverte achetée hier'),
          b('A sealed electric drill with the original receipt', 'Une perceuse dans son emballage fermé avec ticket original'),
          b('An unopened paint roller bought three weeks ago', 'Un rouleau à peinture neuf non ouvert acheté il y a trois semaines'),
        ],
        {
          timer: 45,
          explain: b('"Les planches de bois découpées sur mesure" are explicitly excluded ("ni reprises ni remboursées").', 'Les découpes de bois sur mesure et peintures teintées font exception : elles ne sont ni reprises ni remboursées.'),
        },
      ),
      doc(
        {
          look: 'label',
          title: b('Crème solaire DermProtect - Notice d’utilisation', 'Crème solaire DermProtect - Notice d’utilisation'),
          text: 'Appliquer généreusement 20 minutes avant l’exposition au soleil. Renouveler toutes les 2 heures après baignade.\nUsage externe uniquement : éviter le contact avec les yeux.\nNe convient pas aux nourrissons de moins de 6 mois.',
        },
        b('Which precaution appears on this sunscreen label?', 'Quelle précaution figure sur cette étiquette de crème solaire ?'),
        [
          b('Do not use on babies under 6 months old, and apply 20 minutes before sun exposure.', 'Ne pas appliquer sur les bébés de moins de 6 mois et mettre 20 minutes avant l’exposition.'),
          b('Apply only after finishing swimming.', 'Appliquer seulement après la baignade.'),
          b('Safe for infants aged 2 months.', 'Convient aux nourrissons de 2 mois.'),
          b('Safe to use near the eyes without rinsing.', 'Peut s’appliquer sans danger dans les yeux.'),
        ],
        {
          timer: 40,
          explain: b('Apply 20 min before sun exposure, avoid eyes, and "Ne convient pas aux nourrissons de moins de 6 mois".', 'Mettre 20 minutes avant l’exposition, éviter les yeux et ne pas utiliser chez les nourrissons de moins de 6 mois.'),
        },
      ),
      gap(
        P.completeText,
        'Après avoir versé un ___ de 100 $, il ___ 256 $ à régler. Attention : ouvrir le boîtier ___ la garantie, et cette crème est destinée à un usage ___ uniquement.',
        [['acompte'], ['reste'], ['annule'], ['externe']],
        {
          choices: [
            ['acompte', 'forfait', 'retour'],
            ['reste', 'couvre', 'accepte'],
            ['annule', 'prolonge', 'déduit'],
            ['externe', 'bimestriel', 'agricole'],
          ],
          explain: b('Acompte (deposit), il reste (remains due), annule la garantie (voids warranty), usage externe (external use).', 'Acompte versé, reste à régler, annule la garantie, usage externe.'),
        },
      ),
      ord(
        P.order,
        'L’acompte déjà versé est déduit du montant total.',
        {
          tr: b('The deposit already paid is deducted from the total amount.', 'L’acompte déjà versé est déduit du montant total.'),
          extra: ['ajouté'],
          explain: b('L’acompte déjà versé + est déduit + du montant total.', 'Sur une facture, « être déduit de » indique la soustraction de l’acompte.'),
        },
      ),
      conj(
        'rendre',
        b('Present tense (returning an item / giving back change)', 'Présent (rendre un article en magasin)'),
        [
          ['je', 'rends'],
          ['tu', 'rends'],
          ['il / elle', 'rend'],
          ['nous', 'rendons'],
          ['vous', 'rendez'],
          ['ils / elles', 'rendent'],
        ],
        {
          given: [0, 3],
          explain: b('Like répondre and attendre, "il rend" keeps -d with no -t.', 'Comme répondre et attendre, « il / elle rend » se termine par -d sans -t.'),
        },
      ),
      doc(
        {
          look: 'receipt',
          title: b('Capstone: Atelier Vélo-Cité (Montréal) - Facture finale', 'Synthèse : Atelier Vélo-Cité (Montréal) - Facture finale'),
          text: 'Chaîne neuve et pignon | 60,00 $\nMain-d’œuvre réglage dérailleur | 40,00 $\nRabais étudiant (-15 % sur le total avant taxes) | -15,00 $\nSous-total | 85,00 $\nTaxes (TPS + TVQ) | 12,73 $\nTotal TTC | 97,73 $\nAcompte versé à la prise en charge | -30,00 $\nSolde restant à payer au comptoir | 67,73 $\n\nGarantie : 6 mois sur les pièces remplacées uniquement (hors crevaisons et main-d’œuvre future).',
        },
        b('Capstone check: When picking up the bicycle, how much does the student pay, and what is covered if a new tire gets punctured next month?', 'Synthèse : en récupérant son vélo, combien l’étudiant doit-il payer et que couvre la garantie si un pneu crève le mois prochain ?'),
        [
          b('He pays 67,73 $ at the counter, and punctures are NOT covered under the warranty.', 'Il paie 67,73 $ au comptoir, et les crevaisons ne sont PAS couvertes par la garantie.'),
          b('He pays 97,73 $ at the counter, and punctures are replaced free for 6 months.', 'Il paie 97,73 $ au comptoir, et les crevaisons sont gratuites pendant 6 mois.'),
          b('He pays 85,00 $, and future labour is covered free for 6 months.', 'Il paie 85,00 $, et la main-d’œuvre future est garantie 6 mois.'),
          b('He owes nothing more because the 30 $ deposit covered the whole repair.', 'Il ne doit plus rien car l’acompte de 30 $ couvrait toute la facture.'),
        ],
        {
          timer: 55,
          explain: b('97,73 $ TTC minus the 30,00 $ deposit = 67,73 $ due at pickup. And the warranty explicitly excludes punctures and future labour ("hors crevaisons et main-d’œuvre future")!', 'Total TTC 97,73 $ moins l’acompte de 30,00 $ = 67,73 $ à payer au comptoir ; la garantie de 6 mois exclut expressément crevaisons et main-d’œuvre future.'),
        },
      ),
    ],
    [
      b('On hotel and repair invoices, subtract any "acompte déjà versé" from Total TTC to find the remaining balance.', 'Sur les factures d’hôtel ou de réparation, soustrayez l’« acompte déjà versé » du total TTC pour trouver le reste à payer.'),
      b('Watch split warranty terms: hardware (24 months) vs battery (12 months) or parts vs labour.', 'Repérez les durées de garantie séparées : matériel (24 mois) contre batterie (12 mois), ou pièces seules.'),
      b('Custom-cut items ("sur mesure"), painted-to-order goods, and hygiene items are usually final sale.', 'Les articles sur mesure, teintés à la demande et d’hygiène sont presque toujours exclus des retours.'),
      b('Separate "avant ouverture" (cupboard) from "après ouverture" (fridge + strict day count) on food jars.', 'Distinguez « avant ouverture » (placard) et « après ouverture » (réfrigérateur + délai en jours) sur les bocaux.'),
    ],
    [
      ['dont TVA incluse', b('of which VAT is already included', 'taxe déjà comprise dans le total')],
      ['sur mesure', b('custom-made / cut to size', 'fabriqué ou coupé selon la taille du client')],
      ['un atelier agréé', b('an authorized repair shop', 'réparateur officiellement reconnu par la marque')],
      ['une crevaison', b('a tire puncture / flat tire', 'trou dans un pneu')],
      ['un nourrisson', b('an infant / baby', 'bébé de moins de 12 mois')],
    ],
  ),
];

export default lessons;
