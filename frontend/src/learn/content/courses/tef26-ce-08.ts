import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Tenancy agreements, bank fee notices, and consumer contract clauses appear frequently in TEF Reading B1 and directly protect newcomers in Montréal, Québec, Ottawa, and France. Master how to read Québec TAL lease-renewal notices, French security-deposit rules, automatic contract renewals ("reconduction tacite"), bank card dispute deadlines, and insurance exclusions without getting caught by fine print.',
    'Les baux locatifs, relevés bancaires et clauses de consommation reviennent souvent au TEF Compréhension écrite B1 et protègent concrètement les nouveaux arrivants à Montréal, au Québec, à Ottawa et en France. Apprenez à décrypter avis de renouvellement de bail (TAL), dépôt de garantie, reconduction tacite, opposition bancaire et exclusions de garantie sans vous faire piéger par les petites lignes.',
  ),
  outcomes: [
    b('Decode Québec TAL rent-increase notices and French lease renewal or deposit rules', 'Comprendre les avis d’augmentation de loyer (TAL Québec) et les règles de dépôt de garantie en France'),
    b('Spot automatic renewals ("reconduction tacite"), notice deadlines, and early cancellation fees', 'Repérer la reconduction tacite, les délais de préavis et les pénalités de résiliation anticipée'),
    b('Interpret banking tariff updates, overdraft warnings, and disputed-transaction procedures', 'Lire les changements tarifaires bancaires, alertes de découvert et procédures de contestation'),
    b('Distinguish covered claims from exclusions and deductibles ("franchise") in consumer and insurance contracts', 'Distinguer sinistres couverts, franchises et clauses d’exclusion dans les contrats d’assurance et de garantie'),
  ],
};

const DOC_BAIL_MONTREAL: Doc = {
  look: 'letter',
  title: b('Avis d’augmentation de loyer - Bail résidentiel (Montréal)', 'Avis d’augmentation de loyer - Bail résidentiel (Montréal)'),
  text: 'IMMEUBLES SAINT-LAURENT INC.\nObjet : Renouvellement du bail du 1er juillet 2026 au 30 juin 2027\n\nMadame,\nVotre bail actuel se renouvelle automatiquement aux mêmes conditions, sauf modification du loyer mensuel qui passera de 1 320 $ à 1 375 $ à compter du 1er juillet.\n\nConformément aux règles du Tribunal administratif du logement (TAL), vous disposez d’un mois à partir de la réception de cet avis pour : accepter le renouvellement, refuser l’augmentation tout en conservant le logement, ou aviser de votre départ. Sans réponse de votre part dans ce délai d’un mois, vous êtes réputée avoir accepté le nouveau loyer.',
};

const DOC_BAIL_LYON: Doc = {
  look: 'notice',
  title: b('Extrait de bail d’habitation - Régie Croix-Rousse (Lyon)', 'Extrait de bail d’habitation - Régie Croix-Rousse (Lyon)'),
  text: 'ARTICLE 7 - DÉPÔT DE GARANTIE ET PRÉAVIS\n• Un dépôt de garantie équivalent à un mois de loyer hors charges (780 €) est versé à la signature.\n• Ce montant est restitué dans un délai maximal d’un mois si l’état des lieux de sortie est conforme à celui d’entrée, ou de deux mois en cas de dégradations constatées.\n• En zone tendue, le locataire souhaitant quitter le logement doit adresser son congé par lettre recommandée avec un préavis réduit d’un mois.',
};

const DOC_CONTRAT_GYM: Doc = {
  look: 'notice',
  title: b('Conditions générales - Centre sportif Énergie Plus (Québec)', 'Conditions générales - Centre sportif Énergie Plus (Québec)'),
  text: 'ARTICLE 4 - RECONDUCTION ET RÉSILIATION\nL’abonnement annuel de 12 mois se renouvelle par reconduction tacite d’année en année au tarif en vigueur.\nPour éviter le renouvellement automatique, le membre doit transmettre un avis écrit au moins 30 jours avant la date anniversaire.\nToute résiliation demandée en cours d’année entraîne des frais administratifs de 50 $, sauf déménagement à plus de 30 km du club sur présentation d’une preuve d’adresse.',
};

const DOC_FORFAIT_INTERNET: Doc = {
  look: 'email',
  title: b('Objet : Modification de votre forfait fibre - Opérateur Horizon', 'Objet : Modification de votre forfait fibre - Opérateur Horizon'),
  text: 'De : Service clients <clients@horizon-telecom.fr>\n\nBonjour,\nÀ compter du 1er août, votre abonnement mensuel passera de 29,99 € à 33,99 € en raison de l’ajout de chaînes sportives.\nConformément à la loi sur la consommation, vous pouvez refuser cette modification et résilier votre contrat sans aucun frais ni pénalité jusqu’au 30 novembre, même si vous êtes encore en période d’engagement.',
};

const DOC_BANQUE_ALERTE: Doc = {
  look: 'email',
  title: b('Objet : Modification tarifaire et alerte sécurité - Banque Boréale', 'Objet : Modification tarifaire et alerte sécurité - Banque Boréale'),
  text: 'De : Banque Boréale <avis@banqueboreale.ca>\nÀ : Titulaires de compte courant\n\nBonjour,\n1. À partir du 1er septembre, les virements Interac restent gratuits en nombre illimité, mais les retraits aux guichets d’autres banques passeront à 2,50 $ par opération.\n2. Rappel sécurité : en cas de perte ou de transaction non reconnue sur votre carte, faites opposition immédiatement depuis l’application mobile ou au 1-800-555-0192. La contestation d’un débit frauduleux doit être signalée dans les 30 jours suivant le relevé mensuel.',
};

const DOC_BANQUE_DECOUVERT: Doc = {
  look: 'letter',
  title: b('Banque Nationale Régionale - Avis de dépassement (France)', 'Banque Nationale Régionale - Avis de dépassement (France)'),
  text: 'Objet : Alerte - Solde débiteur non autorisé\n\nMonsieur,\nVotre compte courant présente depuis six jours un solde négatif de -145,00 €, alors que votre autorisation de découvert est fixée à 100 €.\nDes frais de commission d’intervention (8 € par opération, plafonnés à 80 € par mois) seront appliqués si la situation n’est pas régularisée sous 48 heures par virement ou dépôt.',
};

const DOC_GARANTIE_ELECTRO: Doc = {
  look: 'notice',
  title: b('Certificat de garantie - Électroménagers St-Laurent', 'Certificat de garantie - Électroménagers St-Laurent'),
  text: 'GARANTIE LÉGALE ET GARANTIE PROLONGÉE\nTous nos appareils bénéficient gratuitement de la garantie légale de deux ans couvrant pièces et main-d’œuvre en cas de défaut de fabrication.\nSont toutefois exclus de toute couverture : les dommages causés par une surtension électrique, un usage commercial intensif ou le non-respect du détartrage trimestriel indiqué dans le manuel.',
};

const DOC_ASSURANCE_HABITATION: Doc = {
  look: 'letter',
  title: b('Assurance Protège-Logis - Décision d’indemnisation', 'Assurance Protège-Logis - Décision d’indemnisation'),
  text: 'Objet : Sinistre dégât des eaux - Dossier n° 9921-B\n\nMadame,\nVotre demande d’indemnisation pour le remplacement du plancher endommagé (évalué à 1 450 €) a été acceptée.\nConformément à votre contrat, une franchise contractuelle de 250 € demeure à votre charge ; un virement de 1 200 € sera donc versé sous cinq jours ouvrables.\nLes biens personnels entreposés à même le sol dans le sous-sol ne sont pas couverts en raison de la clause d’exclusion n° 14.',
};

const C = 'tef26-ce-08';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-08-l1-leases-rent-notices', 'tef26-ce-08-l1-baux-et-avis-de-loyer'],
    b('Leases, rent increases & security deposits', 'Baux, hausses de loyer et dépôts de garantie'),
    b('Read Québec lease-renewal notices (TAL) and French housing clauses on security deposits and notice periods cleanly.', 'Comprendre les avis de renouvellement de bail au Québec (TAL) et les règles françaises de dépôt de garantie et préavis.'),
    [
      b('Know the three tenant choices on a Québec TAL rent-increase notice and what silence means', 'Connaître les trois options sur un avis du TAL au Québec et l’effet du silence'),
      b('Distinguish 1-month vs 2-month deposit return deadlines in French residential leases', 'Distinguer restitution du dépôt en 1 mois ou 2 mois selon l’état des lieux en France'),
      b('Recognize key tenancy nouns: état des lieux, dépôt de garantie, congé, zone tendue', 'Maîtriser le vocabulaire locatif : état des lieux, dépôt de garantie, préavis réduit'),
    ],
    12,
    [
      exam(
        b('Tenancy & contract reading in TEF B1', 'Baux et contrats au TEF Compréhension écrite B1'),
        b(
          'Contracts and tenant notices test **exact deadlines**, **default consequences if you do not reply**, and **conditional timelines**. In Québec, failing to answer a rent-increase notice within **1 month** means automatic acceptance (*vous êtes réputée avoir accepté*). In France, deposit refund speed depends directly on whether damage is noted on the **état des lieux de sortie**!',
          'Les baux et avis locatifs testent les **délais exacts**, la **conséquence du silence** et les **conditions de remboursement**. Au Québec, ne pas répondre sous **1 mois** à un avis de hausse vaut acceptation (*réputée avoir accepté*). En France, le délai de restitution du dépôt dépend directement de l’**état des lieux de sortie** !',
        ),
      ),
      card(
        b('Québec vs France tenancy vocabulary map', 'Repères locatifs Québec vs France'),
        b(
          'Notice how the two Francophone systems express parallel tenant safeguards:',
          'Comparez les termes essentiels des baux au Canada francophone et en France :',
        ),
        {
          ex: [
            ['Vous êtes réputée avoir accepté le nouveau loyer.', b('Silence = acceptance of the proposed increase (Québec TAL).', 'Le silence pendant 1 mois vaut accord du nouveau loyer.')],
            ['Refuser l’augmentation tout en conservant le logement.', b('You can reject the hike AND stay in the apartment (TAL fixes rent).', 'Vous pouvez refuser la hausse tout en gardant le logement.')],
            ['Dépôt de garantie restitué sous 1 mois si conforme.', b('Refunded within 1 month if move-out condition matches move-in.', 'Rendu sous 1 mois si l’état des lieux de sortie est conforme.')],
          ],
        },
      ),
      flash(
        b('Essential tenancy & lease vocabulary', 'Vocabulaire essentiel du bail d’habitation'),
        [
          ['le bail', b('the residential lease', 'contrat de location d’un logement')],
          ['être réputé(e) avoir accepté', b('to be legally deemed to have accepted', 'être considéré légalement comme ayant dit oui')],
          ['le dépôt de garantie', b('security deposit (held at move-in)', 'somme déposée à l’entrée pour couvrir d’éventuels dégâts')],
          ['l’état des lieux (m.)', b('move-in / move-out inspection report', 'constat écrit de l’état du logement à l’entrée et à la sortie')],
          ['donner congé / aviser de son départ', b('to give formal notice to vacate', 'prévenir officiellement le propriétaire qu’on quitte le logement')],
          ['hors charges', b('excluding utilities / building fees', 'montant du loyer sans l’eau ni les charges communes')],
        ],
      ),
      doc(
        DOC_BAIL_MONTREAL,
        b('A tenant wants to stay in her Montreal apartment, yet thinks the 55 $ rent increase is too high. What can she do within one month?', 'Une locataire veut rester dans son logement à Montréal, mais juge la hausse de 55 $ excessive. Que peut-elle faire dans le mois ?'),
        [
          b('Send a formal reply refusing the rent increase while confirming she is keeping the apartment.', 'Répondre dans le délai d’un mois qu’elle refuse l’augmentation tout en conservant le logement.'),
          b('Stay silent for a month so the old rent of 1 320 $ automatically continues.', 'Ne rien répondre pendant un mois pour garder automatiquement l’ancien loyer de 1 320 $.'),
          b('She must move out on June 30 if she refuses the 1 375 $ rent.', 'Elle doit obligatoirement déménager le 30 juin si elle refuse les 1 375 $.'),
          b('She has until July 1 to negotiate orally with no deadline.', 'Elle a jusqu’au 1er juillet sans aucun délai légal de réponse.'),
        ],
        {
          explain: b('Under Québec TAL rules shown in the notice, option 2 lets her refuse the hike AND stay; doing nothing ("sans réponse") counts as accepting 1 375 $.', 'Le courrier indique explicitement la possibilité de refuser l’augmentation tout en conservant le logement ; le silence vaut acceptation.'),
        },
      ),
      doc(
        DOC_BAIL_LYON,
        b('In Lyon (a "zone tendue"), when must the landlord return the 780 € deposit if the apartment shows zero damage at move-out?', 'À Lyon (zone tendue), dans quel délai le dépôt de 780 € est-il rendu si l’appartement est intact à la sortie ?'),
        [
          b('Within at most one month, matching the clean move-out inspection.', 'Dans un délai maximal d’un mois, l’état des lieux de sortie étant conforme.'),
          b('Within two months automatically for every lease.', 'Toujours dans un délai de deux mois pour tout bail.'),
          b('After three months of notice by email.', 'Après trois mois de préavis par courriel.'),
          b('It is never returned and pays the final month’s rent.', 'Il n’est jamais rendu et sert à payer le dernier loyer.'),
        ],
        {
          explain: b('2 months applies ONLY if damage is noted ("dégradations constatées"); a clean inspection requires refund within 1 month.', 'Le délai est d’un mois si l’état des lieux de sortie est conforme à celui d’entrée (deux mois seulement en cas de dégradations).'),
        },
      ),
      sort(
        b('Sort each lease item into Tenant right / refund or Legal risk / obligation.', 'Classez : Droit / remboursement du locataire ou Risque / obligation légale.'),
        [b('Tenant right / refund', 'Droit / remboursement'), b('Legal risk / obligation', 'Risque / obligation')],
        [
          ['Refuser la hausse et garder le logement', 0],
          ['Silence d’un mois = nouveau loyer accepté', 1],
          ['Restitution du dépôt sous 1 mois si intact', 0],
          ['Donner congé par lettre recommandée', 1],
          ['Préavis réduit à un mois en zone tendue', 0],
          ['Délai porté à 2 mois en cas de dégradations', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['hors charges', b('excluding utilities / service fees', 'sans compter les charges de l’immeuble')],
          ['en cas de dégradations', b('if damage is found', 'si le logement a été abîmé')],
          ['préavis réduit', b('shortened notice period', 'délai plus court pour quitter le logement')],
          ['être réputé avoir accepté', b('be deemed to have agreed', 'être considéré comme d’accord par défaut')],
          ['l’état des lieux', b('inspection checklist (entry/exit)', 'document décrivant l’état précis des pièces')],
        ],
      ),
      gap(
        P.completeText,
        'Sans réponse dans le délai d’un mois, le locataire est ___ avoir accepté la hausse. En France, le dépôt de ___ est restitué sous un mois si l’___ des lieux est conforme.',
        [['réputé'], ['garantie'], ['état']],
        {
          choices: [
            ['réputé', 'refusé', 'résilié'],
            ['garantie', 'préavis', 'loyer'],
            ['état', 'avis', 'accord'],
          ],
          explain: b('Réputé avoir accepté (deemed to have accepted), dépôt de garantie (security deposit), état des lieux (inspection).', '« Réputé avoir accepté », « dépôt de garantie », « état des lieux ».'),
        },
      ),
      ord(
        P.order,
        'Le dépôt de garantie est restitué sous un mois sans dégradations.',
        {
          tr: b('The security deposit is returned within one month if there is no damage.', 'Le dépôt de garantie est restitué sous un mois sans dégradations.'),
          extra: ['jamais'],
          explain: b('Subject (Le dépôt de garantie) + passive verb (est restitué) + deadline + condition.', '« Sous un mois » indique le délai maximal ; « sans dégradations » exprime la condition.'),
        },
      ),
      mc(
        P.read,
        [
          b('Send her notice by registered letter one month before leaving.', 'Envoyer son congé par lettre recommandée avec un préavis d’un mois.'),
          b('Wait three months because every French lease demands a three-month notice.', 'Attendre trois mois car tout bail exige trois mois de préavis.'),
          b('Text the building agency on the morning of her move.', 'Envoyer un simple texto à la régie le matin du déménagement.'),
          b('Pay two extra months of rent regardless of zone tendue status.', 'Payer deux mois supplémentaires malgré la zone tendue.'),
        ],
        {
          fr: 'Selon DOC_BAIL_LYON, comment une locataire doit-elle résilier son bail à Lyon ?',
          explain: b('In a "zone tendue" like Lyon, the notice period is reduced to 1 month ("préavis réduit d’un mois") sent by registered letter.', 'À Lyon (zone tendue), le congé s’envoie par lettre recommandée avec un préavis réduit d’un mois.'),
        },
      ),
      conj(
        'restituer',
        b('Present tense (returning a deposit or keys)', 'Présent (restituer un dépôt ou des clés)'),
        [
          ['je', 'restitue'],
          ['tu', 'restitues'],
          ['il / elle', 'restitue'],
          ['nous', 'restituons'],
          ['vous', 'restituez'],
          ['ils / elles', 'restituent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: le propriétaire restitue le dépôt dans le délai légal.', 'Verbe régulier du 1er groupe : le bailleur restitue la somme sous un mois.'),
        },
      ),
    ],
    [
      b('On a Québec TAL notice, silence for 1 month equals acceptance of the new rent.', 'Sur un avis de renouvellement au Québec, le silence pendant un mois vaut acceptation du nouveau loyer.'),
      b('Know the three TAL options: accept & stay, refuse hike & stay, or give notice to leave.', 'Retenez les trois choix TAL : accepter et rester, refuser la hausse tout en restant, ou partir.'),
      b('In France, deposit return is 1 month if the exit inspection matches entry, vs 2 months if damage is recorded.', 'En France, le dépôt est rendu sous 1 mois si l’état des lieux est conforme, et 2 mois en cas de dégradations.'),
      b('Check whether a city is a "zone tendue", cutting residential notice from 3 months down to 1 month.', 'Vérifiez la mention « zone tendue », qui réduit le préavis du locataire à un mois.'),
    ],
    [
      ['un bail (des baux)', b('a lease agreement', 'contrat écrit de location')],
      ['un dépôt de garantie', b('a security deposit', 'somme versée en garantie à la signature')],
      ['un état des lieux', b('a property inspection report', 'relevé détaillé de l’état du logement')],
      ['donner congé', b('to give notice to vacate', 'notifier officiellement son départ')],
      ['restituer', b('to return / refund', 'rendre une somme ou un objet dû')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-08-l2-auto-renewal-cancellation-traps', 'tef26-ce-08-l2-reconduction-tacite-et-resiliation'],
    b('Auto-renewal & cancellation fee traps', 'Reconduction tacite et pièges de résiliation'),
    b('Decode automatic contract renewals, cancellation deadlines, relocation exemptions, and fee-free exit rights after price hikes.', 'Décrypter reconduction tacite, délais de résiliation, exceptions pour déménagement et sortie sans frais après hausse tarifaire.'),
    [
      b('Understand "reconduction tacite" and calculate exact notice cutoffs before the anniversary date', 'Comprendre la reconduction tacite et respecter le préavis avant la date anniversaire'),
      b('Spot fee-waiver exceptions such as moving > 30 km or unilateral provider price increases', 'Repérer les dispenses de frais (déménagement > 30 km, hausse imposée par l’opérateur)'),
      b('Recognize that fixed-term lock-ins can be exited early when the company alters the price', 'Savoir qu’une modification tarifaire annule les pénalités d’engagement'),
    ],
    12,
    [
      trap(
        b('The "Still locked in, so you must pay a penalty" trap', 'Le piège de la période d’engagement face à une hausse'),
        b(
          'Consumer contracts love two opposite rules:\n1. **Normal early exit**: quitting a 12-month gym or telecom plan mid-year triggers fees (`50 $ de frais administratifs`), *unless* you meet a written exemption (moving > 30 km with proof).\n2. **Unilateral price increase**: if an internet/mobile provider **raises the monthly rate** (`passera de 29,99 € à 33,99 €`), French & Canadian consumer law lets you **cancel with ZERO fees** even during your lock-in period (`même en période d’engagement`)!',
          'Les contrats jouent sur deux règles inverses :\n1. **Résiliation simple** : partir en cours d’année coûte des frais (`50 $`), *sauf* exception prévue (déménagement à plus de 30 km avec justificatif).\n2. **Hausse de tarif décidée par l’opérateur** : si votre forfait augmente (`29,99 € -> 33,99 €`), vous pouvez **résilier SANS aucuns frais**, même pendant votre période d’engagement !',
        ),
      ),
      tip(
        b('Key contract-exit markers to underline first', 'Repères clés de sortie de contrat'),
        b(
          '• **Reconduction tacite** = auto-renews silently unless you write in advance.\n• **Date anniversaire** = exact yearly renewal day (count backwards 30 days!).\n• **Sans aucun frais ni pénalité** = fee-free exit window.\n• **Sur présentation d’une preuve** = exemption applies ONLY if you attach proof.',
          '• **Reconduction tacite** = renouvellement automatique sans signature nouvelle.\n• **Date anniversaire** = jour exact où le contrat repart pour un an (comptez le préavis avant !).\n• **Sans aucun frais ni pénalité** = sortie gratuite dans le délai prévu.\n• **Sur présentation d’une preuve** = l’exonération exige un justificatif écrit.',
        ),
      ),
      flash(
        b('Contract renewal & cancellation terms', 'Vocabulaire des abonnements et résiliations'),
        [
          ['la reconduction tacite', b('automatic silent renewal', 'renouvellement automatique à l’échéance')],
          ['résilier un contrat', b('to cancel / terminate a contract', 'mettre fin officiellement à un abonnement')],
          ['la date anniversaire', b('contract anniversary date', 'jour exact marquant un an d’abonnement')],
          ['la période d’engagement', b('minimum lock-in period', 'durée minimale obligatoire du contrat')],
          ['sans frais ni pénalité', b('with no fees or penalty', 'gratuitement, sans indemnité de rupture')],
          ['un avis écrit', b('a written cancellation notice', 'courrier ou courriel formel de rupture')],
        ],
      ),
      doc(
        DOC_CONTRAT_GYM,
        b('Sophie moves 45 km away in month 7 of her gym contract. How can she cancel without paying the 50 $ fee?', 'Sophie déménage à 45 km au 7e mois de son abonnement sportif. Comment éviter les 50 $ de frais administratifs ?'),
        [
          b('Provide proof of her new address showing she moved more than 30 km from the club.', 'Fournir une preuve de sa nouvelle adresse confirmant qu’elle habite à plus de 30 km du club.'),
          b('She cannot avoid the 50 $ fee mid-year under any circumstances.', 'Elle doit obligatoirement payer les 50 $ car la résiliation a lieu en cours d’année.'),
          b('Simply stop going to the club and cancel her credit card.', 'Cesser d’aller au club et bloquer sa carte bancaire.'),
          b('Wait 30 days before the anniversary date and pay 50 $ anyway.', 'Attendre 30 jours avant la date anniversaire tout en payant 50 $.'),
        ],
        {
          explain: b('Mid-year cancellation costs 50 $, EXCEPT when moving > 30 km away ("sauf déménagement à plus de 30 km") with proof of address ("preuve d’adresse").', 'Les frais de 50 $ sont annulés en cas de déménagement à plus de 30 km sur présentation d’une preuve d’adresse.'),
        },
      ),
      doc(
        DOC_FORFAIT_INTERNET,
        b('A customer signed a 24-month contract six months ago and does NOT want the sports channels or the 33,99 € price. What are his rights?', 'Un client engagé pour 24 mois depuis six mois refuse les chaînes sportives et les 33,99 €. Quel est son droit ?'),
        [
          b('He can cancel his contract completely free of penalty up to November 30 despite still being in his commitment period.', 'Il peut résilier son contrat sans aucuns frais ni pénalité jusqu’au 30 novembre, même en période d’engagement.'),
          b('He must wait 18 more months until his lock-in ends or pay early termination penalties.', 'Il doit attendre la fin des 24 mois ou payer des pénalités de rupture.'),
          b('He can refuse the price hike and keep his exact plan at 29,99 € forever.', 'Il garde automatiquement son forfait à 29,99 € s’il refuse les chaînes.'),
          b('He must cancel before July 15 or pay double in August.', 'Il doit résilier avant le 15 juillet sinon la facture double en août.'),
        ],
        {
          explain: b('Consumer law lets him reject the unilateral price hike by cancelling free of penalty up to November 30, even during a lock-in period.', 'La hausse unilatérale autorise la résiliation sans frais ni pénalité jusqu’au 30 novembre, même pendant la période d’engagement.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The membership automatically renews each year unless the member sends written notice 30 days ahead.', 'L’abonnement se prolonge automatiquement chaque année sauf avis écrit envoyé 30 jours avant.'),
          b('The contract ends automatically after 12 months with no action needed.', 'Le contrat s’arrête tout seul au bout de 12 mois sans démarche.'),
          b('Members must visit the gym in person every month to sign a renewal.', 'Les membres doivent signer un papier tous les mois à l’accueil.'),
          b('The price drops automatically each anniversary date.', 'Le tarif diminue automatiquement chaque année à la date anniversaire.'),
        ],
        {
          fr: 'Dans DOC_CONTRAT_GYM, que signifie « se renouvelle par reconduction tacite d’année en année » ?',
          explain: b('"Tacite" means silent / automatic: without written notice 30 days before the anniversary date, it renews for another year.', 'La reconduction tacite signifie que le contrat se poursuit automatiquement sans nouvelle signature, faute de préavis écrit à temps.'),
        },
      ),
      gap(
        P.completeText,
        'Ce contrat fonctionne par ___ tacite. Pour ___ sans frais avant la date ___ , envoyez un avis écrit sous 30 jours.',
        [['reconduction'], ['résilier'], ['anniversaire']],
        {
          choices: [
            ['reconduction', 'pénalité', 'présentation'],
            ['résilier', 'renouveler', 'engager'],
            ['anniversaire', 'sportive', 'écrite'],
          ],
          explain: b('Reconduction tacite (automatic renewal), résilier (cancel), date anniversaire (anniversary date).', '« Reconduction tacite », « résilier sans frais », « date anniversaire ».'),
        },
      ),
      sort(
        b('Sort each clause into Allows fee-free cancellation or Triggers automatic renewal / fee.', 'Classez : Permet de résilier sans frais ou Entraîne reconduction / frais.'),
        [b('Allows fee-free cancellation', 'Résiliation sans frais'), b('Triggers automatic renewal / fee', 'Reconduction / frais')],
        [
          ['Opérateur qui augmente le tarif mensuel', 0],
          ['Oublier d’écrire 30 jours avant la date anniversaire', 1],
          ['Déménager à 50 km avec preuve d’adresse', 0],
          ['Quitter le club en cours d’année sans motif prévu', 1],
          ['Résilier avant le 30 novembre suite à la hausse', 0],
          ['Laisser courir la reconduction tacite', 1],
        ],
      ),
      ord(
        P.order,
        'Vous pouvez résilier votre abonnement sans frais jusqu’au trente novembre.',
        {
          tr: b('You may cancel your subscription at no charge until November 30.', 'Vous pouvez résilier votre abonnement sans frais jusqu’au trente novembre.'),
          extra: ['jamais'],
          explain: b('Vous pouvez + infinitive (résilier) + object + sans frais + deadline (jusqu’au trente novembre).', 'Structure modale simple : « pouvoir + résilier sans frais jusqu’à + date ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['reconduction tacite', b('automatic renewal unless cancelled', 'prolongation automatique sans réabonnement')],
          ['en cours d’année', b('mid-year / before term ends', 'avant la fin de la période prévue')],
          ['période d’engagement', b('minimum contract term', 'durée minimale durant laquelle on s’engage')],
          ['tarif en vigueur', b('currently active price rate', 'prix officiel appliqué à ce moment')],
          ['sans pénalité', b('with no cancellation fee', 'sans aucune indemnité à payer')],
        ],
      ),
      dict(
        'La résiliation s’effectue par avis écrit trente jours avant l’échéance.',
        {
          voice: 'f',
          hint: b('Watch "résiliation" (-tion, single s) and "échéance".', 'Attention à « résiliation » et à « l’échéance ».'),
        },
      ),
    ],
    [
      b('"Reconduction tacite" means automatic yearly renewal unless you write within the advance notice window.', 'La « reconduction tacite » prolonge le contrat d’un an automatiquement si vous ne le résiliez pas à temps.'),
      b('Look for exceptions after "sauf": moving > 30 km with proof often waives early exit fees.', 'Lisez les exceptions après « sauf » : un déménagement avec justificatif annule souvent les frais.'),
      b('When a telecom provider raises your monthly price, you gain a legal window to exit penalty-free even if still locked in.', 'Une hausse tarifaire imposée par l’opérateur permet de résilier sans pénalité, même en période d’engagement.'),
      b('Calculate notice deadlines backward from the "date anniversaire", not from today.', 'Calculez le préavis en reculant à partir de la date anniversaire du contrat.'),
    ],
    [
      ['la reconduction tacite', b('automatic silent renewal', 'renouvellement automatique sans formalité')],
      ['résilier', b('to cancel / terminate (a contract)', 'mettre fin à un abonnement ou bail')],
      ['une période d’engagement', b('minimum lock-in period', 'durée minimale obligatoire d’un forfait')],
      ['en vigueur', b('currently applicable / active', 'actuellement valable')],
      ['une pénalité', b('a penalty fee', 'somme exigée en cas de rupture ou retard')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-08-l3-banking-notices-disputes', 'tef26-ce-08-l3-avis-bancaires-et-litiges'],
    b('Banking fees, overdrafts & card disputes', 'Avis bancaires, découvert et opposition'),
    b('Navigate bank tariff updates, unauthorized overdraft warnings, and 30-day card dispute rules cleanly under timed conditions.', 'Maîtriser changements tarifaires bancaires, alertes de découvert non autorisé et délais de contestation en temps limité.'),
    [
      b('Separate unchanged free bank services from new third-party ATM fees in bank emails', 'Distinguer services maintenus gratuits et nouveaux frais de retrait hors réseau'),
      b('Calculate overdraft exposure vs authorized limit and 48-hour cure windows', 'Comparer dépassement réel, découvert autorisé et délai de régularisation de 48 h'),
      b('Handle lost cards and disputed transactions accurately in a customer-service dialogue', 'Gérer perte de carte et contestation de débit frauduleux en dialogue bancaire'),
    ],
    13,
    [
      exam(
        b('Reading Canadian & French banking notices at B1 speed', 'Lire les avis bancaires canadiens et français au niveau B1'),
        b(
          'Banking documents test **fee splits** (what stays free vs what increases), **limits** (`découvert autorisé de 100 €` vs `-145 €`), **monthly caps** (`plafonnés à 80 € par mois`), and **strict reporting deadlines** (`dans les 30 jours suivant le relevé`). Always verify which specific channel stops a fraud loss (`application mobile ou numéro d’urgence`)!',
          'Les courriers bancaires testent **ce qui reste gratuit vs ce qui augmente**, les **plafonds** (`découvert autorisé de 100 €` contre `-145 €`, `plafonnés à 80 €`), et les **délais stricts de contestation** (`30 jours après le relevé`). Repérez vite le bon canal d’opposition !',
        ),
      ),
      doc(
        DOC_BANQUE_ALERTE,
        b('After September 1 at Banque Boréale, when does a client pay a 2,50 $ fee?', 'Après le 1er septembre à la Banque Boréale, dans quel cas le client paie-t-il 2,50 $ ?'),
        [
          b('Each time he withdraws cash at another bank’s ATM.', 'Chaque fois qu’il retire de l’argent au guichet d’une autre banque.'),
          b('Every time he sends an Interac e-Transfer.', 'Pour chaque virement Interac envoyé à un ami.'),
          b('When he reports a fraudulent charge within 30 days.', 'Lorsqu’il conteste un débit frauduleux dans les 30 jours.'),
          b('Whenever he checks his balance on the mobile app.', 'À chaque consultation de son solde sur l’application mobile.'),
        ],
        {
          timer: 45,
          explain: b('Interac transfers stay unlimited and free; only cash withdrawals at OTHER banks’ ATMs rise to 2,50 $ per transaction starting Sept 1.', 'Les virements Interac restent gratuits et illimités ; seuls les retraits aux guichets d’autres banques passent à 2,50 $.'),
        },
      ),
      doc(
        DOC_BANQUE_DECOUVERT,
        b('Why did the bank send this overdraft warning, and how can the client avoid intervention fees?', 'Pourquoi la banque envoie-t-elle cet avis, et comment le client évite-t-il les commissions d’intervention ?'),
        [
          b('His -145 € balance exceeds his 100 € overdraft limit; he must deposit or transfer funds within 48 hours.', 'Son solde de -145 € dépasse son découvert autorisé de 100 € ; il doit régulariser sous 48 heures par virement ou dépôt.'),
          b('Any negative balance triggers an 80 € instant fine even inside the 100 € limit.', 'Tout solde négatif déclenche immédiatement 80 € d’amende même sous les 100 €.'),
          b('He has 30 days to return the account to zero without any fees.', 'Il dispose de 30 jours sans aucun frais pour rembourser les 145 €.'),
          b('The bank automatically closed his account six days ago.', 'La banque a déjà clôturé son compte courant il y a six jours.'),
        ],
        {
          timer: 45,
          explain: b('Authorized overdraft is 100 €, yet his balance is -145 € for 6 days; bringing it back within 48 hours via transfer or deposit avoids the 8 €/operation commission (capped at 80 €/month).', 'Le découvert autorisé (100 €) est dépassé (-145 €) ; une régularisation sous 48 h par virement ou dépôt évite les frais de 8 € (plafonnés à 80 €/mois).'),
        },
      ),
      mc(
        P.read,
        [
          b('30 days from the date of the monthly bank statement.', '30 jours à compter du relevé mensuel.'),
          b('48 hours from the transaction only, or no refund is possible.', '48 heures après l’achat uniquement, sinon aucun recours n’existe.'),
          b('One full year after receiving the new bank card.', 'Une année complète après réception de la nouvelle carte.'),
          b('Only on September 1 each year.', 'Uniquement le 1er septembre de chaque année.'),
        ],
        {
          fr: 'Selon DOC_BANQUE_ALERTE, quel est le délai maximal pour signaler un débit frauduleux déjà apparu sur le compte ?',
          explain: b('Point 2 states: "dans les 30 jours suivant le relevé mensuel" (within 30 days after the monthly statement).', 'Le point 2 précise un délai maximal de « 30 jours suivant le relevé mensuel ».'),
        },
      ),
      dlg(
        b('Disputing an unknown card charge', 'Contester un débit inconnu auprès de la banque'),
        b('You spot an unrecognized online payment on your monthly statement and contact Banque Boréale immediately.', 'Vous repérez un paiement en ligne inconnu sur votre relevé mensuel et appelez la banque.'),
        [['Conseillère', 'f'], ['Client', 'm']],
        [
          [0, 'Banque Boréale, bonjour ! En quoi puis-je vous aider aujourd’hui ?', 'Banque Boréale, hello! How can I help you today?'],
          [1, 'Bonjour madame, j’ai reçu mon relevé hier et je vois un débit de 210 $ que je n’ai jamais effectué.', 'Hello ma’am, I got my statement yesterday and see a 210 $ charge I never made.'],
          [0, {
            options: [
              'Vous êtes largement dans le délai de 30 jours. Avez-vous déjà fait opposition à votre carte sur l’application ?',
              'Désolée, il fallait nous prévenir dans les 48 heures : nous ne pouvons plus rien faire.',
              'Ne bloquez surtout pas votre carte, attendez le prochain relevé mensuel.',
            ],
            explain: b('Under DOC_BANQUE_ALERTE, fraudulent debits can be disputed within 30 days of the monthly statement, and the card should be blocked immediately ("faire opposition").', 'Dans le délai de 30 jours après le relevé, il faut signaler le débit frauduleux et faire opposition immédiatement sur la carte.'),
          }],
          [1, 'Oui, je viens de la bloquer sur l’application mobile à l’instant !', 'Yes, I just blocked it on the mobile app right now!'],
        ],
        true,
      ),
      dict(
        'Faites opposition immédiatement sur votre carte en cas de débit frauduleux.',
        {
          voice: 'f2',
          hint: b('Watch "Faites opposition" (two p’s) and "frauduleux".', 'Attention aux deux p d’« opposition » et au -x final de « frauduleux ».'),
        },
      ),
      gap(
        P.completeText,
        'Votre solde ___ dépasse votre autorisation de ___ . Merci de ___ la situation sous 48 heures pour éviter les commissions d’intervention.',
        [['débiteur'], ['découvert'], ['régulariser']],
        {
          choices: [
            ['débiteur', 'illimité', 'mensuel'],
            ['découvert', 'virement', 'guichet'],
            ['régulariser', 'contester', 'plafonner'],
          ],
          explain: b('Solde débiteur (negative/overdrawn balance), autorisation de découvert (overdraft allowance), régulariser (bring back into compliance).', '« Solde débiteur », « autorisation de découvert », « régulariser la situation ».'),
        },
      ),
      sort(
        b('Sort each banking action into Prevents fees / protects funds or Triggers charges / risk.', 'Classez : Évite les frais / protège le compte ou Entraîne frais / risque.'),
        [b('Prevents fees / protects funds', 'Évite les frais / protège'), b('Triggers charges / risk', 'Entraîne frais / risque')],
        [
          ['Envoyer un virement Interac à Banque Boréale', 0],
          ['Retirer au guichet d’une autre banque après le 1er sept.', 1],
          ['Régulariser le découvert sous 48 heures', 0],
          ['Rester à -145 € avec un plafond de 100 €', 1],
          ['Faire opposition dès la perte de la carte', 0],
          ['Attendre plus de 30 jours après le relevé pour contester', 1],
        ],
      ),
      ord(
        P.order,
        'Les commissions d’intervention sont plafonnées à quatre-vingts euros par mois.',
        {
          tr: b('Overdraft intervention fees are capped at eighty euros per month.', 'Les commissions d’intervention sont plafonnées à quatre-vingts euros par mois.'),
          extra: ['illimitées'],
          explain: b('Subject (Les commissions d’intervention) + passive (sont plafonnées à) + cap (quatre-vingts euros par mois).', 'Note orthographique : « quatre-vingts » prend un -s final lorsqu’il clôt le nombre.'),
        },
      ),
      pairs(
        P.match,
        [
          ['faire opposition', b('to block / cancel a lost or stolen card', 'bloquer immédiatement une carte bancaire')],
          ['un solde débiteur', b('a negative / overdrawn balance', 'compte en dessous de zéro')],
          ['plafonné à', b('capped at a maximum of', 'limité à un montant maximal')],
          ['un relevé mensuel', b('a monthly bank statement', 'document listant les opérations du mois')],
          ['contester un débit', b('to dispute a charge', 'signaler une opération non autorisée')],
        ],
      ),
      say(
        'Je souhaite contester un débit frauduleux sur mon dernier relevé bancaire.',
        b('I would like to dispute a fraudulent charge on my latest bank statement.', 'Je souhaite contester un débit frauduleux sur mon dernier relevé bancaire.'),
        { tip: b('Link "un débit frauduleux" cleanly without stressing the silent final -x.', 'Le -x final de « frauduleux » est muet.') },
      ),
    ],
    [
      b('Contrast what stays free ("virements Interac gratuits") with what adds a fee ("retraits aux guichets d’autres banques").', 'Distinguez ce qui reste gratuit (« virements Interac ») des opérations payantes (« guichets d’autres banques »).'),
      b('Separate authorized overdraft ("découvert autorisé de 100 €") from unauthorized excess ("-145 €").', 'Comparez le découvert autorisé (100 €) au solde réel (-145 €) pour repérer le dépassement.'),
      b('"Plafonnés à 80 €" means a maximum cap, never a minimum charge.', '« Plafonnés à 80 € » fixe un maximum mensuel, jamais un tarif fixe obligatoire.'),
      b('Know the two card-fraud steps: block immediately ("faire opposition") AND report within 30 days of the statement.', 'Retenez les deux réflexes fraude : faire opposition tout de suite et contester sous 30 jours après le relevé.'),
    ],
    [
      ['faire opposition', b('to freeze / cancel a card immediately', 'bloquer une carte perdue ou piratée')],
      ['un découvert autorisé', b('an approved overdraft limit', 'solde négatif permis par contrat')],
      ['un solde débiteur', b('an overdrawn / negative balance', 'montant négatif sur le compte')],
      ['plafonné à', b('capped at', 'limité au maximum à')],
      ['régulariser', b('to settle / bring into good standing', 'remettre un compte en conformité')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-08-l4-warranties-insurance-exclusions', 'tef26-ce-08-l4-garanties-et-exclusions'],
    b('Warranties, deductibles & exclusion clauses', 'Garanties, franchises et clauses d’exclusion'),
    b('Read product warranties, insurance payouts, deductibles ("franchise"), and hidden exclusion rules accurately under exam timing.', 'Maîtriser garanties légales, franchises d’assurance et clauses d’exclusion en temps chronométré.'),
    [
      b('Subtract the contractual deductible ("franchise") accurately from approved repair claims', 'Calculer l’indemnisation nette en soustrayant la franchise contractuelle'),
      b('Catch warranty disqualifications (power surges, poor maintenance, basement floor storage)', 'Repérer les causes d’exclusion (surtension, défaut d’entretien, biens posés au sol)'),
      b('Distinguish free statutory warranties ("garantie légale") from paid optional extensions', 'Distinguer la garantie légale gratuite de la garantie commerciale facultative'),
    ],
    13,
    [
      tip(
        b('The three classic traps in warranty & insurance letters', 'Les trois pièges classiques des garanties et assurances'),
        b(
          '• **Free statutory warranty (`garantie légale`)**: covers manufacturing faults (*défaut de fabrication*) for 2 years automatically without extra purchase.\n• **Deductible (`une franchise`)**: the fixed portion **subtracted** from your payout (*damage 1 450 € minus 250 € franchise = 1 200 € paid*).\n• **Exclusion (`sont exclus de toute couverture`)**: check user errors (*no descaling*, *electrical surge*, *items stored directly on a basement floor*).',
          '• **Garantie légale gratuite** : couvre automatiquement les défauts de fabrication pendant 2 ans sans payer de supplément.\n• **Franchise** : somme qui **reste à votre charge** (dégâts 1 450 € - franchise 250 € = 1 200 € versés).\n• **Clause d’exclusion** : vérifiez les causes rejetées (*surtension, manque de détartrage, objets posés à même le sol en sous-sol*).',
        ),
      ),
      flash(
        b('Warranty & insurance contract vocabulary', 'Vocabulaire des garanties et assurances'),
        [
          ['pièces et main-d’œuvre', b('parts and repair labour', 'composants remplacés et temps de travail du technicien')],
          ['un défaut de fabrication', b('a manufacturing defect', 'panne liée à la conception ou fabrication de l’appareil')],
          ['une surtension électrique', b('an electrical power surge', 'hausse brutale de tension endommageant un appareil')],
          ['une franchise', b('insurance deductible (out-of-pocket share)', 'montant restant à la charge de l’assuré après sinistre')],
          ['un sinistre', b('an insured loss / incident (water leak, fire)', 'dommage accidentel déclaré à l’assurance')],
          ['à même le sol', b('directly on the floor (unraised)', 'posé directement par terre sans étagère ni palette')],
        ],
      ),
      doc(
        DOC_GARANTIE_ELECTRO,
        b('A customer’s 10-month-old espresso machine stops working after she never descaled it despite manual warnings. Will the warranty cover the repair free?', 'Une machine à café âgée de 10 mois tombe en panne parce que sa propriétaire ne l’a jamais détartrée. La garantie paie-t-elle la réparation ?'),
        [
          b('No, because failing to perform required descaling falls under the warranty exclusions.', 'Non, car le non-respect du détartrage trimestriel figure parmi les exclusions de garantie.'),
          b('Yes, because the 2-year legal warranty covers absolutely every breakdown without exception.', 'Oui, car la garantie légale de deux ans couvre absolument toutes les pannes sans exception.'),
          b('Yes, if she only used the machine for personal home coffee.', 'Oui, à condition d’avoir utilisé l’appareil uniquement à la maison.'),
          b('No, because parts and labour are only covered for 6 months.', 'Non, car pièces et main-d’œuvre ne sont garanties que 6 mois.'),
        ],
        {
          timer: 45,
          explain: b('Though within 2 years, failing to follow quarterly descaling ("non-respect du détartrage trimestriel") is explicitly excluded from all coverage.', 'Même avant deux ans, l’absence de détartrage prévu au manuel fait partie des exclusions explicites.'),
        },
      ),
      doc(
        DOC_ASSURANCE_HABITATION,
        b('Why does the homeowner receive 1 200 € instead of 1 450 € for her floor, and why are her basement boxes unpaid?', 'Pourquoi l’assurée reçoit-elle 1 200 € au lieu de 1 450 € pour le plancher, et pourquoi les cartons du sous-sol sont-ils refusés ?'),
        [
          b('A 250 € contract deductible applies to the floor, and floor-level items in a basement are excluded under clause 14.', 'Une franchise de 250 € est déduite pour le plancher, et les biens posés à même le sol au sous-sol sont exclus par la clause 14.'),
          b('The insurer cut 250 € as a penalty for reporting the leak late.', 'L’assureur retire 250 € d’amende pour déclaration tardive du sinistre.'),
          b('She will receive the missing 250 € plus basement compensation next month.', 'Elle touchera les 250 € restants et l’indemnité du sous-sol le mois prochain.'),
          b('The insurer refused the floor repair completely and only paid for basement storage.', 'L’assurance a refusé le plancher et remboursé uniquement les biens du sous-sol.'),
        ],
        {
          timer: 45,
          explain: b('1 450 € floor loss minus 250 € deductible ("franchise") = 1 200 € payout; basement goods stored directly on the floor ("à même le sol") are excluded by clause 14.', '1 450 € moins la franchise de 250 € donnent 1 200 € ; les biens posés à même le sol en sous-sol tombent sous la clause d’exclusion n° 14.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('Both replacement parts and technician repair time are included at zero cost.', 'Les composants de rechange et le travail du réparateur sont inclus gratuitement.'),
          b('The customer receives spare parts only and must pay the technician separately.', 'Le client reçoit seulement les pièces et paie le technicien à part.'),
          b('The store refunds the cash price without ever repairing the product.', 'Le magasin rembourse en espèces sans jamais réparer l’appareil.'),
          b('Coverage applies exclusively to commercial restaurants.', 'La couverture s’applique uniquement aux cuisines professionnelles.'),
        ],
        {
          fr: 'Dans DOC_GARANTIE_ELECTRO, que signifie « couvrant pièces et main-d’œuvre » ?',
          explain: b('"Pièces" = spare parts; "main-d’œuvre" = technician labour cost.', '« Pièces et main-d’œuvre » couvre à la fois les composants défectueux et le coût de la réparation.'),
        },
      ),
      dict(
        'Une franchise de deux cent cinquante euros demeure à la charge de l’assuré.',
        {
          voice: 'm',
          hint: b('Watch "cent" invariable before "cinquante" (no -s on cent!).', 'Pas de -s à « cent » devant « cinquante » ; attention à « assuré ».'),
        },
      ),
      gap(
        P.completeText,
        'La garantie légale couvre tout défaut de ___ . En revanche, les dégâts liés à une ___ électrique sont exclus, et une ___ contractuelle reste déduite en assurance.',
        [['fabrication'], ['surtension'], ['franchise']],
        {
          choices: [
            ['fabrication', 'détartrage', 'indemnisation'],
            ['surtension', 'main-d’œuvre', 'conformité'],
            ['franchise', 'couverture', 'exclusion'],
          ],
          explain: b('Défaut de fabrication (manufacturing fault), surtension électrique (power surge), franchise contractuelle (deductible).', '« Défaut de fabrication », « surtension électrique », « franchise contractuelle ».'),
        },
      ),
      ord(
        P.order,
        'Les objets posés à même le sol ne sont pas couverts.',
        {
          tr: b('Items placed directly on the floor are not covered.', 'Les objets posés à même le sol ne sont pas couverts.'),
          extra: ['toujours'],
          explain: b('Subject (Les objets posés à même le sol) + ne sont pas + couverts.', 'Locution adverbiale figée : « à même le sol » (= directement sur le sol).'),
        },
      ),
      conj(
        'couvrir',
        b('Present tense (what a warranty or policy covers)', 'Présent (couvrir un sinistre ou défaut)'),
        [
          ['je', 'couvre'],
          ['tu', 'couvres'],
          ['il / elle', 'couvre'],
          ['nous', 'couvrons'],
          ['vous', 'couvrez'],
          ['ils / elles', 'couvrent'],
        ],
        {
          given: [0, 3],
          explain: b('Couvrir ends like -er verbs in the present tense (elle couvre, elles couvrent), even though its infinitive is in -ir!', 'Bien qu’en -ir, couvrir se conjugue au présent comme le 1er groupe : il couvre, ils couvrent.'),
        },
      ),
      trap(
        b('Do not confuse "franchise" in business (franchise store) with "franchise" in insurance!', 'Ne confondez pas franchise commerciale et franchise d’assurance !'),
        b(
          'In insurance contracts (home, auto, travel), **la franchise** ALWAYS means **your out-of-pocket deductible**: the fixed sum **deducted** from your reimbursement (*1 450 € - 250 € = 1 200 €*), NEVER a bonus!',
          'Dans un contrat d’assurance (habitation, auto, voyage), **la franchise** désigne toujours **la somme qui reste à votre charge**, donc déduite de votre remboursement (*1 450 € - 250 € = 1 200 €*) !',
        ),
      ),
    ],
    [
      b('In French insurance letters, subtract "la franchise" from the assessed damage to verify the final payout.', 'En assurance, soustrayez « la franchise » du dommage évalué pour obtenir le montant réellement versé.'),
      b('Read exclusion lists carefully after "Sont toutefois exclus": neglect (lack of descaling), surges, and commercial use void warranties.', 'Lisez les listes après « Sont exclus » : défaut d’entretien, surtension ou usage commercial annulent la garantie.'),
      b('Remember that "garantie légale" is free by law and covers manufacturing defects ("défaut de fabrication").', 'La garantie légale est gratuite et couvre les défauts de fabrication sans payer d’extension.'),
      b('Check spatial exclusions in home insurance such as "à même le sol dans le sous-sol" (basement items stored on the floor).', 'Surveillez les exclusions de stockage en assurance habitation, comme les biens « à même le sol au sous-sol ».'),
    ],
    [
      ['une franchise', b('an insurance deductible', 'part du sinistre non remboursée restant à charge')],
      ['un sinistre', b('a covered incident / claim', 'événement dommageable (incendie, fuite, vol)')],
      ['pièces et main-d’œuvre', b('parts and labour', 'composants neufs et travail du réparateur')],
      ['une surtension', b('a power surge', 'hausse brusque de courant électrique')],
      ['à même le sol', b('directly on the floor', 'posé directement par terre sans protection')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-08-l5-devoir-note-tef', 'tef26-ce-08-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Leases, Banking & Contracts', 'Devoir noté type TEF : baux, banque et contrats'),
    b('Complete a timed B1 TEF assessment spanning sublease clauses, card-fee updates, 14-day withdrawal rights, bank fraud rules, and a capstone tenancy-and-deposit dossier.', 'Réussir un devoir noté chronométré B1 sur sous-location, frais de carte, rétractation de 14 jours, fraude bancaire et dossier de synthèse locatif.'),
    [
      b('Solve 8 timed B1 legal and consumer reading items in 45 to 60 seconds each', 'Résoudre 8 questions chronométrées B1 en 45 à 60 secondes chacune'),
      b('Verify notice timing, cooling-off periods ("délai de rétractation"), and sublease permissions', 'Vérifier préavis, délai de rétractation de 14 jours et autorisations de sous-location'),
      b('Evaluate a full multi-clause consumer & tenancy dispute without falling for legal decoys', 'Analyser un dossier locatif complet sans céder aux pièges juridiques'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Tenancy, Banking & Consumer Clauses', 'Devoir noté type TEF : baux, banque et clauses contractuelles'),
        b(
          '**TEF B1 Assignment Rules**: Check numbers, dates, and exception connectors (**sauf**, **toutefois**, **à défaut**, **sans préavis**). Remember: zero penalty on TEF Reading, so eliminate traps methodically and answer every question!',
          '**Règles du devoir TEF B1** : contrôlez chiffres, dates et mots d’exception (**sauf**, **toutefois**, **à défaut**, **sans frais**). Aucun point négatif au TEF CE : répondez à chaque question.',
        ),
      ),
      doc(
        {
          look: 'letter',
          title: b('Clause de sous-location - Coopérative d’habitation (Québec)', 'Clause de sous-location - Coopérative d’habitation (Québec)'),
          text: 'ARTICLE 11 - CESSION ET SOUS-LOCATION\nLe locataire qui souhaite sous-louer son logement pendant un séjour temporaire à l’étranger doit aviser le propriétaire par écrit au moins 15 jours à l’avance, en précisant le nom et l’adresse du sous-locataire.\nLe propriétaire ne peut refuser le sous-locataire sans motif sérieux (insolvabilité ou antécédents avérés). La sous-location à des fins touristiques de courte durée demeure strictement interdite.',
        },
        b('A Quebec tenant plans a 4-month work trip and wants a colleague to rent her apartment while she is away. Which rule applies?', 'Une locataire part 4 mois en mission et souhaite sous-louer son logement à un collègue. Quelle règle s’applique ?'),
        [
          b('She must notify the landlord in writing at least 15 days ahead with the colleague’s details; refusal requires a serious reason.', 'Elle doit aviser le propriétaire par écrit au moins 15 jours avant avec les coordonnées du collègue ; le refus exige un motif sérieux.'),
          b('She can sublet secretly without telling the landlord if the stay is under six months.', 'Elle peut sous-louer sans prévenir le propriétaire pour un séjour de moins de six mois.'),
          b('The landlord can reject any subtenant arbitrarily without explaining why.', 'Le propriétaire peut refuser tout sous-locataire sans justification.'),
          b('Only short-term tourist rentals per night are permitted by Article 11.', 'Seule la location touristique de courte durée est autorisée par l’article 11.'),
        ],
        {
          timer: 45,
          explain: b('15-day prior written notice with subtenant name/address is required, and refusal needs a serious ground ("motif sérieux"). Tourist short-term rentals are banned.', 'Préavis écrit de 15 jours avec nom et adresse du sous-locataire ; le refus nécessite un motif sérieux, et la location touristique reste interdite.'),
        },
      ),
      doc(
        {
          look: 'notice',
          title: b('Droit de rétractation - Vente à distance (France / Europe)', 'Droit de rétractation - Vente à distance (France / Europe)'),
          text: 'INFORMATION CONSOMMATEUR\nPour tout achat commandé en ligne ou par téléphone, vous disposez d’un délai légal de rétractation de 14 jours calendaires à compter de la réception du colis, sans avoir à justifier de motif.\nSeuls les frais de retour du produit restent à la charge de l’acheteur, sauf mention « retour offert » sur la facture.\nCe droit ne s’applique pas aux articles personnalisés fabriqués sur mesure ni aux billets de spectacle datés.',
        },
        b('A customer orders custom-engraved glasses online and changes her mind three days after delivery. Can she return them for a full refund?', 'Une cliente commande en ligne des verres gravés sur mesure et change d’avis trois jours après réception. Peut-elle exercer le droit de rétractation ?'),
        [
          b('No, because custom-made personalized items are excluded from the 14-day right of withdrawal.', 'Non, car les articles personnalisés fabriqués sur mesure sont exclus du délai de rétractation de 14 jours.'),
          b('Yes, because every online purchase without exception can be returned within 14 days.', 'Oui, car tout achat en ligne sans exception bénéficie des 14 jours de rétractation.'),
          b('Yes, provided she pays a 50 % restocking penalty.', 'Oui, à condition de payer une pénalité de 50 %.'),
          b('No, because the withdrawal period only lasts 48 hours after ordering.', 'Non, car le délai ne dure que 48 heures après la commande.'),
        ],
        {
          timer: 50,
          explain: b('Standard online purchases enjoy 14 days from delivery without giving a reason, EXCEPT custom personalized goods ("articles personnalisés fabriqués sur mesure") and dated show tickets.', 'Le délai de 14 jours dès réception exclut explicitement les articles personnalisés sur mesure et les billets datés.'),
        },
      ),
      doc(
        {
          look: 'email',
          title: b('Objet : Nouvelle cotisation carte Visa Prestige - Banque des Cantons', 'Objet : Nouvelle cotisation carte Visa Prestige - Banque des Cantons'),
          text: 'De : Service cartes <cartes@banquecantons.ca>\n\nBonjour,\nÀ compter du 1er novembre, la cotisation annuelle de votre carte Visa Prestige passera de 120 $ à 145 $.\nToutefois, la cotisation demeurera entièrement remboursée chaque année pour les titulaires effectuant au moins 18 000 $ d’achats annuels ou conservant un solde minimal de 5 000 $ dans leur compte épargne.\nPour rétrograder gratuitement vers une carte sans frais annuels avant le 1er novembre, appelez le 1-888-555-0144.',
        },
        b('How can a client keep her Visa Prestige card without paying the 145 $ annual fee next year?', 'Comment une cliente peut-elle garder sa carte Visa Prestige sans payer les 145 $ l’an prochain ?'),
        [
          b('Spend at least 18 000 $ per year on the card OR keep at least 5 000 $ in her savings account.', 'Dépenser au moins 18 000 $ par an avec la carte OU conserver un solde minimal de 5 000 $ dans son compte épargne.'),
          b('Switch to the free basic card while keeping the Visa Prestige perks.', 'Passer à la carte gratuite tout en conservant exactement la carte Visa Prestige.'),
          b('Spend 5 000 $ per year on the card and close her savings account.', 'Dépenser 5 000 $ par an sur la carte et fermer son compte épargne.'),
          b('Nothing waives the 145 $ fee starting November 1.', 'Aucune condition ne permet d’annuler la cotisation de 145 $.'),
        ],
        {
          timer: 50,
          explain: b('Two OR conditions qualify for full annual fee rebate: >= 18 000 $ annual spend OR >= 5 000 $ savings balance.', 'La cotisation reste remboursée si l’un des deux seuils est atteint : 18 000 $ d’achats annuels OU 5 000 $ sur le compte épargne.'),
        },
      ),
      doc(
        {
          look: 'letter',
          title: b('Mise en demeure amiable - Retour de colis défectueux (Ottawa)', 'Mise en demeure amiable - Retour de colis défectueux (Ottawa)'),
          text: 'Objet : Demande de remboursement - Commande n° 7741\n\nMonsieur le Directeur,\nMalgré deux courriels restés sans réponse les 3 et 12 mai, l’appareil reçu endommagé le 1er mai n’a toujours pas été remboursé (419,00 $).\nPar la présente, je vous accorde un dernier délai de dix jours ouvrables dès réception de ce courrier pour effectuer le virement sur ma carte. À défaut de règlement, je saisirai l’Office de la protection du consommateur.',
        },
        b('What will the buyer do if the store fails to refund 419,00 $ within 10 business days of receiving this letter?', 'Que fera l’acheteur si le magasin ne rembourse pas les 419,00 $ sous 10 jours ouvrables ?'),
        [
          b('He will submit a formal complaint to the consumer protection agency.', 'Il saisira l’Office de la protection du consommateur.'),
          b('He will accept a store credit valid for two weeks.', 'Il acceptera un bon d’achat valable deux semaines.'),
          b('He will wait two more months before sending a third email.', 'Il attendra deux mois supplémentaires pour envoyer un troisième courriel.'),
          b('He will return a second undamaged item at his own expense.', 'Il renverra un second article intact à ses propres frais.'),
        ],
        {
          timer: 45,
          explain: b('"À défaut de règlement, je saisirai l’Office de la protection du consommateur" states his formal escalation step after the 10-day deadline.', 'À défaut de règlement sous 10 jours ouvrables, il saisira l’Office de la protection du consommateur.'),
        },
      ),
      doc(
        {
          look: 'notice',
          title: b('Prêt automobile - Remboursement anticipé (France)', 'Prêt automobile - Remboursement anticipé (France)'),
          text: 'CONDITIONS DE REMBOURSEMENT\nL’emprunteur peut rembourser par anticipation tout ou partie du capital restant dû à tout moment.\nAucune indemnité de remboursement anticipé n’est exigée lorsque le remboursement porte sur un montant inférieur ou égal à 10 000 € sur une période de douze mois.\nAu-delà de 10 000 €, une indemnité maximale de 0,5 % à 1 % du capital remboursé peut être facturée selon la durée restante.',
        },
        b('A borrower pays off 7 500 € early all at once during the second year of her car loan. What extra fee does the bank charge?', 'Une emprunteuse rembourse 7 500 € par anticipation en une fois lors de la deuxième année de son prêt auto. Quels frais paie-t-elle ?'),
        [
          b('Zero early-repayment fee, because 7 500 € is under the 10 000 € twelve-month threshold.', 'Aucuns frais de remboursement anticipé, car 7 500 € restent en dessous du seuil de 10 000 € sur 12 mois.'),
          b('An automatic 1 % penalty regardless of the amount repaid.', 'Une pénalité automatique de 1 % quel que soit le montant remboursé.'),
          b('0,5 % on the 7 500 €, because partial early payments are penalized.', '0,5 % sur les 7 500 €, les remboursements partiels étant pénalisés.'),
          b('Early repayment is forbidden during the first two years.', 'Tout remboursement anticipé est interdit durant les deux premières années.'),
        ],
        {
          timer: 50,
          explain: b('Under 10 000 € within a 12-month period, zero early-repayment indemnity ("Aucune indemnité") is charged.', 'Jusqu’à 10 000 € sur 12 mois, aucune indemnité de remboursement anticipé n’est exigée.'),
        },
      ),
      gap(
        P.completeText,
        'En cas de hausse de tarif, vous pouvez ___ sans pénalité. Pour un achat en ligne non personnalisé, le délai de ___ est de 14 jours dès la ___ du colis.',
        [['résilier'], ['rétractation'], ['réception']],
        {
          choices: [
            ['résilier', 'sous-louer', 'plafonner'],
            ['rétractation', 'franchise', 'cotisation'],
            ['réception', 'surtension', 'insolvabilité'],
          ],
          explain: b('Résilier (cancel), délai de rétractation (withdrawal period), dès la réception du colis (upon delivery).', '« Résilier sans pénalité », « délai de rétractation », « dès la réception ».'),
        },
      ),
      ord(
        P.order,
        'Le propriétaire ne peut refuser le sous-locataire sans motif sérieux.',
        {
          tr: b('The landlord cannot refuse the subtenant without a serious reason.', 'Le propriétaire ne peut refuser le sous-locataire sans motif sérieux.'),
          extra: ['toujours'],
          explain: b('Formal negation with pouvoir uses "ne peut" (often omitting "pas") + infinitive (refuser) + sans motif sérieux.', 'Tournure juridique soignée : « ne peut refuser + COD + sans motif sérieux ».'),
        },
      ),
      conj(
        'résilier',
        b('Present tense (terminating a lease, policy, or subscription)', 'Présent (résilier un contrat ou bail)'),
        [
          ['je', 'résilie'],
          ['tu', 'résilies'],
          ['il / elle', 'résilie'],
          ['nous', 'résilions'],
          ['vous', 'résiliez'],
          ['ils / elles', 'résilient'],
        ],
        {
          given: [0, 3],
          explain: b('Verbs in -ier keep the i before -ons/-ez in the present: nous résilions, vous résiliez.', 'Verbe en -ier : on conserve le « i » devant « -ons » et « -ez » (nous résilions, vous résiliez).'),
        },
      ),
      doc(
        {
          look: 'letter',
          title: b('Synthèse : Fin de bail, dépôt de garantie et facture d’eau (Montréal / Lyon)', 'Synthèse : Fin de bail, dépôt de garantie et facture d’eau'),
          text: 'CABINET GESTION MÉTROPOLE - CLÔTURE DE DOSSIER LOCATIF\n\nMadame Tremblay,\n\nSuite à votre départ le 31 mai et à la remise des clés le jour même, nous vous informons du règlement final de votre dossier.\n1. L’état des lieux de sortie ne révèle aucune dégradation dans le logement ; toutefois, une peinture d’usure normale dans le couloir est prise en charge par le propriétaire conformément à la loi.\n2. Comme prévu par l’article 9, une retenue provisoire de 160 € (20 % du dépôt de garantie de 800 €) est conservée jusqu’à l’arrêté annuel des charges d’immeuble prévu en novembre, mais le solde de 640 € vous sera viré dès le 20 juin.\n3. Concernant le forfait stationnement optionnel que vous aviez déjà réglé pour tout le mois de juin par erreur, la somme de 65 € sera ajoutée à ce virement de 640 €, portant le versement total de juin à 705 €.',
        },
        b('Capstone decision: Why does Madame Tremblay receive 705 € in June, and what happens to the remaining 160 €?', 'Synthèse : pourquoi Mme Tremblay reçoit-elle 705 € en juin, et que devient la retenue de 160 € ?'),
        [
          b('She receives 640 € (80 % of her 800 € deposit because normal corridor wear is owner-paid) plus 65 € overpaid parking, while 160 € stays held until the November building-fee settlement.', 'Elle reçoit 640 € (80 % du dépôt car l’usure normale est à la charge du bailleur) plus 65 € de parking trop perçu, tandis que 160 € attendent l’arrêté des charges en novembre.'),
          b('The landlord deducted 160 € permanently to repaint the corridor.', 'Le bailleur a gardé définitivement 160 € pour repeindre le couloir.'),
          b('Her entire 800 € deposit is frozen until November because of damage in the apartment.', 'La totalité des 800 € est bloquée jusqu’en novembre à cause de dégradations.'),
          b('She gets 640 € only and loses the 65 € optional parking charge.', 'Elle reçoit seulement 640 € et perd les 65 € du stationnement de juin.'),
        ],
        {
          timer: 60,
          explain: b('Normal wear ("usure normale") costs the tenant nothing; 80 % of 800 € (640 €) + 65 € overpaid June parking = 705 € wired June 20, while 160 € (20 %) is a temporary hold until November annual charges settle.', 'L’usure normale du couloir ne lui coûte rien : 640 € (80 % du dépôt) + 65 € de parking remboursé = 705 € versés le 20 juin ; 160 € restent en attente jusqu’à la régularisation annuelle de novembre.'),
        },
      ),
    ],
    [
      b('In sublease clauses, separate legal notice (15 days with details) from banned short-term tourist rentals.', 'En sous-location, distinguez le préavis légal de 15 jours avec coordonnées et l’interdiction touristique.'),
      b('Know the 14-day online withdrawal exclusions: custom-made personalized items and dated tickets.', 'Retenez les exclusions du délai de rétractation de 14 jours : articles sur mesure et billets datés.'),
      b('Watch compound payout math in capstone letters: deposit refund minus temporary hold PLUS overpaid parking!', 'Faites l’addition exacte des soldes dans les lettres de clôture (dépôt rendu - retenue provisoire + trop-perçu).'),
      b('"Usure normale" (normal wear and tear) is paid by the landlord, never deducted from the tenant’s deposit.', 'L’« usure normale » d’un logement incombe au propriétaire, jamais au dépôt du locataire.'),
    ],
    [
      ['une sous-location', b('a sublease / subletting', 'location provisoire par le locataire à un tiers')],
      ['le délai de rétractation', b('cooling-off / withdrawal period', 'délai légal pour annuler un achat à distance')],
      ['une mise en demeure', b('formal notice of demand', 'courrier officiel sommant d’agir sous un délai')],
      ['une retenue provisoire', b('a temporary withholding', 'somme gardée temporairement avant régularisation')],
      ['l’usure normale', b('normal wear and tear', 'vieillissement naturel dû à un usage courant')],
    ],
  ),
];

export default lessons;
