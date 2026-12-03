import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Master B2 phone inquiries for TEF Expression Orale Section A around car-sharing, subscriptions, roadside assistance, and warranties. You will move beyond simple price-and-time questions to probe insurance deductibles, commitment clauses, hidden fees, cancellation notice periods, and consumer recourse in formal vous calls.',
    'Maîtrisez la section A de l’expression orale du TEF au niveau B2 autour de l’autopartage, des abonnements, du dépannage et des garanties. Vous dépasserez les questions simples pour vérifier franchises d’assurance, clauses d’engagement, frais cachés, préavis de résiliation et recours en cas de litige au vouvoiement.',
  ),
  outcomes: [
    b('Verify car-sharing deductibles, mileage limits, security deposits, and late-return fees', 'Vérifier franchises d’assurance, kilométrage inclus, dépôt de garantie et pénalités de retard'),
    b('Uncover commitment clauses, automatic renewals, and cancellation notice in service contracts', 'Repérer durée d’engagement, reconduction tacite, frais de dossier et préavis de résiliation'),
    b('Probe exclusions, labor coverage, and loaner vehicles in repair and warranty offers', 'Interroger sur les exclusions de garantie, la main-d’œuvre et le prêt d’un bien de remplacement'),
    b('Use formal B2 indirect stems (j’aimerais savoir si, pourriez-vous me préciser) under 5-minute pacing', 'Employer les tournures B2 polies (j’aimerais savoir si, pourriez-vous me préciser) en cinq minutes'),
  ],
};

const DOC_AUTOPARTAGE: Doc = {
  look: 'ad',
  title: b('Petite annonce : Autopartage Citiz’Mobilité Montréal', 'Petite annonce : Autopartage Citiz’Mobilité Montréal'),
  text: 'AUTOPARTAGE CITIZ’MOBILITÉ MONTRÉAL\nVoitures électriques et hybrides en libre-service 24h/24\nStationnement réservé dans 18 arrondissements\nInscription en ligne rapide - Appelez notre conseiller pour connaître les modalités du forfait.',
};

const DOC_ABONNEMENT_COWORKING: Doc = {
  look: 'ad',
  title: b('Petite annonce : Espace Horizon Coworking Lyon', 'Petite annonce : Espace Horizon Coworking Lyon'),
  text: 'ABONNEMENT COWORKING HORIZON LYON\nAccès illimité aux postes partagés, fibre très haut débit et café offert\nForfait flexible dès 149 € par mois\nAppelez notre accueil pour réserver votre visite et obtenir la brochure tarifaire.',
};

const DOC_DEPANNAGE_GARANTIE: Doc = {
  look: 'notice',
  title: b('Notice : Garantie Sérénité Auto Plus', 'Notice : Garantie Sérénité Auto Plus'),
  text: 'GARANTIE SÉRÉNITÉ AUTO PLUS\nCouverture panne mécanique et assistance routière partout au Québec et en Ontario\nRemorquage rapide vers un atelier agréé\nService à la clientèle disponible par téléphone pour toute question sur les conditions.',
};

const DOC_CONTRAT_ELECTRO: Doc = {
  look: 'ad',
  title: b('Petite annonce : Atelier Électro-Confiance Québec', 'Petite annonce : Atelier Électro-Confiance Québec'),
  text: 'ATELIER ÉLECTRO-CONFIANCE QUÉBEC\nÉlectroménager reconditionné et réparations garanties\nLivraison à domicile sous 48 heures dans la région de Québec\nContactez notre service après-vente par téléphone pour les détails du contrat.',
};

const DOC_EXAM_VELO_CARGO: Doc = {
  look: 'ad',
  title: b('Annonce type TEF : Location longue durée Vélo-Cargo', 'Annonce type TEF : Location longue durée Vélo-Cargo'),
  text: 'VILLE & FAMILLE BORDEAUX : LOCATION VÉLO-CARGO ÉLECTRIQUE\nLouez un vélo-cargo robuste à l’année avec antivol homologué inclus\nEntretien périodique proposé en atelier partenaire\nAppelez notre agence pour connaître l’ensemble des conditions d’abonnement.',
};

const C = 'tef26-eoa-07';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eoa-07-l1-car-sharing-insurance-deductibles', 'tef26-eoa-07-l1-autopartage-et-franchises'],
    b('Car-sharing ads: deductibles, mileage & deposits', 'Autopartage : franchises, kilométrage et caution'),
    b('Read car-sharing ads like a B2 candidate and probe insurance deductibles, mileage caps, and security deposits.', 'Lire une annonce d’autopartage au niveau B2 et vérifier franchises, plafonds kilométriques et dépôts de garantie.'),
    [
      b('Target missing contractual terms instead of surface price and availability alone', 'Cibler les clauses contractuelles absentes plutôt que le seul tarif affiché'),
      b('Ask politely about deductibles, security deposits, and extra drivers with j’aimerais savoir si', 'Questionner sur la franchise, la caution et le second conducteur avec j’aimerais savoir si'),
      b('Master essential B2 mobility and insurance vocabulary cleanly aloud', 'Maîtriser le lexique B2 de l’autopartage et de l’assurance à l’oral'),
    ],
    12,
    [
      exam(
        b('B2 Section A Shift: From Surface Facts to Contractual Risk', 'Cap B2 en Section A : vérifier les clauses cachées'),
        b(
          'At B1, candidates ask basic logistics (price, hours, address). To score **B2 / NCLC 7+** in TEF Section A, you must check **real-world obligations**: insurance **deductibles** (*la franchise*), **security deposits** (*le dépôt de garantie*), **mileage limits**, **late penalties**, and **driver eligibility**. Use polite indirect stems rather than blunt lists.',
          'En B1, on demande surtout prix, horaires et adresse. Pour viser **B2 / NCLC 7+**, interrogez sur les **risques concrets du contrat** : la **franchise** d’assurance, le **dépôt de garantie**, le **kilométrage inclus**, les **pénalités de retard** et les **conditions d’âge**. Adoptez des tournures polies et indirectes.',
        ),
      ),
      card(
        b('High-value B2 stems for car-sharing calls', 'Tournures B2 efficaces pour un contrat d’autopartage'),
        b(
          'Frame each contractual question smoothly with **indirect forms** and **conditional politeness**:',
          'Introduisez chaque vérification contractuelle avec des **questions indirectes** et le **conditionnel de politesse** :',
        ),
        {
          ex: [
            ['J’aimerais savoir si l’assurance tous risques est comprise dans le tarif de base.', b('I would like to know whether comprehensive insurance is included in the base rate.', 'Pose une question indirecte sur l’étendue de la couverture.')],
            ['Pourriez-vous me préciser le montant de la franchise en cas d’accrochage ?', b('Could you specify the deductible amount in the event of a minor collision?', 'Vérifie la somme restant à votre charge après un sinistre.')],
            ['Y a-t-il un kilométrage maximal par trajet ou des frais par kilomètre supplémentaire ?', b('Is there a maximum mileage per trip or fees per extra kilometer?', 'Repère un éventuel dépassement tarifaire.')],
          ],
        },
      ),
      flash(
        b('B2 car-sharing & insurance essentials', 'Mots clés B2 : autopartage et assurance'),
        [
          ['une franchise d’assurance', b('an insurance deductible / excess', 'somme qui reste à la charge du client après un sinistre')],
          ['un dépôt de garantie', b('a security deposit', 'montant bloqué ou versé pour couvrir d’éventuels dégâts')],
          ['le kilométrage inclus', b('included mileage allowance', 'distance comprise dans le forfait avant facturation en plus')],
          ['un conducteur additionnel', b('an additional driver', 'autre personne autorisée à conduire le véhicule')],
          ['une pénalité de retard', b('a late-return penalty', 'frais facturés si la voiture est rendue après l’heure prévue')],
          ['une recharge incluse', b('included electric charging', 'coût de l’électricité ou du carburant compris dans l’offre')],
        ],
      ),
      doc(
        DOC_AUTOPARTAGE,
        b('Looking at the Citiz’Mobilité ad, which group of questions targets ESSENTIAL missing contract details?', 'Dans l’annonce Citiz’Mobilité, quelle série vise uniquement des clauses absentes essentielles ?'),
        [
          b('Deductible amount, included mileage per trip, security deposit, and charging cost', 'Montant de la franchise, kilométrage inclus, dépôt de garantie et coût de la recharge'),
          b('Whether vehicles are electric, 24/7 access, and parking in 18 districts', 'Si les véhicules sont électriques, accessibles vingt-quatre heures sur vingt-quatre et garés dans dix-huit quartiers'),
          b('How to sign up initially and whether cars are recent models', 'Comment se fait l’inscription initiale et si les voitures sont récentes'),
          b('Only the phone number and the name of the city', 'Uniquement le numéro de téléphone et le nom de la ville'),
        ],
        {
          timer: 40,
          explain: b('Electric cars, 24/7 self-service, parking in 18 districts, and online sign-up are printed; financial risks and limits are missing.', 'Véhicules récents électriques, libre-service, dix-huit arrondissements et inscription en ligne sont déjà écrits.'),
        },
      ),
      hear(
        'Le tarif horaire comprend cent kilomètres par jour, mais chaque kilomètre supplémentaire est facturé trente-cinq cents, et la franchise s’élève à sept cents dollars.',
        b('What financial conditions did the agent just explain?', 'Quelles conditions financières le conseiller vient-il de préciser ?'),
        [
          b('100 km/day included, $0.35 per extra km, and a $700 deductible', 'Cent kilomètres inclus par jour, trente-cinq sous par kilomètre en plus et sept cents dollars de franchise'),
          b('Unlimited kilometers per day and zero deductible in all cases', 'Kilométrage illimité chaque jour et aucune franchise dans tous les cas'),
          b('35 km/day included and a $100 security deposit returned weekly', 'Trente-cinq kilomètres par jour et un dépôt de cent dollars rendu chaque semaine'),
          b('100 free minutes and $70 for full electric charging', 'Cent minutes gratuites et soixante-dix dollars pour la recharge complète'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('Notice the three exact figures: « cent kilomètres », « trente-cinq cents », and « sept cents dollars » for the deductible.', 'Repérez les trois chiffres exacts : cent kilomètres, trente-cinq cents et sept cents dollars de franchise.'),
        },
      ),
      mc(
        P.best,
        [
          b('Pourriez-vous me préciser si un rachat de franchise est proposé lors de la réservation ?', 'Pourriez-vous me préciser si un rachat de franchise est proposé lors de la réservation ?'),
          b('C’est combien la franchise quand on casse la voiture ?', 'C’est combien la franchise quand on casse la voiture ?'),
          b('Est-ce que tu sais s’il y a du stationnement dans les arrondissements ?', 'Est-ce que tu sais s’il y a du stationnement dans les arrondissements ?'),
          b('Votre annonce parle d’autopartage, vous avez des voitures électriques ?', 'Votre annonce parle d’autopartage, vous avez des voitures électriques ?'),
        ],
        {
          fr: 'Quelle question de niveau B2 vérifie la protection financière avec courtoisie et précision ?',
          explain: b('Uses formal conditional « Pourriez-vous me préciser si… » and asks a genuine B2 risk-reduction question (« rachat de franchise »).', 'Emploie le conditionnel poli « Pourriez-vous me préciser si… » et aborde le rachat de franchise.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un rachat de franchise', b('deductible waiver / reduction option', 'option payante pour réduire ou supprimer la franchise')],
          ['en cas d’accrochage', b('in the event of a minor collision', 'lors d’un petit choc ou accident matériel')],
          ['facturé en supplément', b('billed as an extra charge', 'ajouté au prix de base sur la facture finale')],
          ['sans frais de dossier', b('with no administrative setup fee', 'sans coût supplémentaire à l’ouverture du compte')],
          ['sous réserve d’ancienneté', b('subject to license tenure', 'à condition d’avoir le permis depuis un certain nombre d’années')],
        ],
      ),
      gap(
        P.completeText,
        'J’aimerais savoir si l’assurance ___ un second conducteur sans frais et quel est le ___ exact du ___ de garantie.',
        [['couvre'], ['montant'], ['dépôt']],
        {
          choices: [
            ['couvre', 'conduit', 'annule'],
            ['montant', 'quartier', 'permis'],
            ['dépôt', 'kilomètre', 'retard'],
          ],
          explain: b('Collocations: « l’assurance couvre », « le montant exact », and « le dépôt de garantie ».', 'Collocations exactes : « l’assurance couvre », « le montant exact » et « le dépôt de garantie ».'),
        },
      ),
      ord(
        P.order,
        'Pourriez-vous me préciser le montant de la franchise ?',
        {
          tr: b('Could you specify the amount of the deductible?', 'Pourriez-vous me préciser le montant de la franchise ?'),
          extra: ['jamais'],
          explain: b('Polite conditional stem « Pourriez-vous me préciser » + noun phrase « le montant de la franchise ? ».', 'Formule polie « Pourriez-vous me préciser » suivie du groupe nominal « le montant de la franchise ? ».'),
        },
      ),
      conj(
        'couvrir',
        b('Present tense (insurance and warranty coverage)', 'Présent (ce que l’assurance ou la garantie prend en charge)'),
        [
          ['ce forfait', 'couvre'],
          ['cette option', 'couvre'],
          ['nous', 'couvrons'],
          ['vous', 'couvrez'],
          ['les contrats', 'couvrent'],
        ],
        {
          given: [2, 3],
          explain: b('Like ouvrir, couvrir takes -e endings in the singular present (couvre) and -ent in the plural (couvrent).', 'Comme ouvrir, couvrir prend les terminaisons -e au singulier et -ent au pluriel au présent.'),
        },
      ),
      say(
        'J’aimerais savoir si la franchise peut être réduite et si le kilométrage journalier est plafonné.',
        b('I would like to know if the deductible can be reduced and if daily mileage is capped.', 'J’aimerais savoir si la franchise peut être réduite et si le kilométrage journalier est plafonné.'),
        { tip: b('Keep a smooth, measured pace across both clauses joined by "et si".', 'Enchaînez calmement les deux propositions reliées par « et si ».') },
      ),
    ],
    [
      b('Move past price and location: always probe deductible, deposit, mileage cap, and extra drivers.', 'Allez au-delà du prix et du lieu : vérifiez franchise, caution, kilométrage et conducteur additionnel.'),
      b('Use indirect questions (« J’aimerais savoir si… ») and conditional (« Pourriez-vous… ») for B2 register.', 'Privilégiez « J’aimerais savoir si… » et « Pourriez-vous… » pour maintenir un registre B2 soigné.'),
      b('Listen closely for conditional fees such as per-kilometer surcharges or minimum license tenure.', 'Soyez attentif aux coûts conditionnels : kilomètres en trop ou ancienneté minimale du permis.'),
    ],
    [
      ['une franchise', b('an insurance deductible', 'part des frais de sinistre non remboursée par l’assureur')],
      ['un dépôt de garantie', b('a security deposit', 'somme retenue temporairement comme protection financière')],
      ['plafonné', b('capped / subject to a limit', 'limité à un maximum précis')],
      ['un accrochage', b('a minor fender-bender / scrape', 'petit accident sans gravité')],
      ['en supplément', b('at an extra charge', 'en plus du tarif annoncé')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eoa-07-l2-subscriptions-fine-print-traps', 'tef26-eoa-07-l2-abonnements-et-clauses-pieges'],
    b('Subscriptions, commitment traps & notice periods', 'Abonnements : durée d’engagement, préavis et frais'),
    b('Spot hidden subscription traps like automatic renewal and exit penalties, while avoiding B2 Section A mistakes.', 'Débusquer reconduction tacite, engagement caché et frais de résiliation sans tomber dans les pièges de Section A.'),
    [
      b('Probe minimum commitment, notice periods, and automatic renewal on "flexible" subscription ads', 'Vérifier engagement minimal, préavis et reconduction tacite derrière un forfait dit flexible'),
      b('Avoid repeating ad text or using direct blunt imperatives on the phone', 'Éviter de répéter les mots de l’annonce ou d’enchaîner des ordres secs au téléphone'),
      b('Categorize subscription clauses into Entry Fees, Ongoing Rules, and Cancellation Terms', 'Distinguer frais d’ouverture, règles d’utilisation et modalités de résiliation'),
    ],
    12,
    [
      trap(
        b('B2 Traps: Trusting "flexible" and asking flat yes/no questions', 'Pièges B2 : croire le mot « flexible » et poser des questions sèches'),
        b(
          'Ads love vague words like *forfait flexible* or *dès 149 €*. Two common pitfalls lower scores to B1: **1. Taking "flexible" at face value** without asking about **préavis** (notice) or **frais de dossier** (setup fees); **2. Blunt telegraphic stems** (*C’est combien ? Et la résiliation ?*) instead of full polite questions.',
          'Les annonces aiment les formules vagues comme *forfait flexible* ou *dès 149 €*. Deux erreurs font chuter la note en B1 : **1. Prendre « flexible » au pied de la lettre** sans vérifier le **préavis** ou les **frais de dossier** ; **2. Enchaîner des questions télégraphiques** (*Et la résiliation ?*) au lieu de phrases complètes et courtoises.',
        ),
      ),
      tip(
        b('Three fine-print probes every B2 caller keeps ready', 'Trois réflexes pour sonder les petites lignes d’un abonnement'),
        b(
          'Whenever an ad sells a membership or pass, test the **entry cost**, **renewal rule**, and **exit procedure**:',
          'Devant tout abonnement, vérifiez systématiquement l’**entrée**, le **renouvellement** et la **sortie** :',
        ),
        {
          ex: [
            ['Cet abonnement comporte-t-il une durée d’engagement minimale ou des frais d’inscription ?', b('Does this subscription carry a minimum commitment period or registration fees?', 'Utilise l’inversion formelle pour vérifier le verrouillage initial.')],
            ['Sous quel délai faut-il envoyer son préavis pour éviter la reconduction tacite ?', b('How far in advance must one send notice to avoid automatic renewal?', 'Vérifie la règle exacte d’annulation avant renouvellement.')],
            ['Est-il possible de suspendre le forfait temporairement en cas de déplacement ?', b('Is it possible to pause the plan temporarily in case of travel?', 'Vérifie la souplesse réelle du contrat.')],
          ],
        },
      ),
      flash(
        b('Subscription & contract fine-print terms', 'Lexique B2 des abonnements et résiliations'),
        [
          ['une durée d’engagement', b('a minimum commitment period', 'période obligatoire pendant laquelle on ne peut pas quitter sans frais')],
          ['un préavis de résiliation', b('a cancellation notice period', 'délai exigé avant la fin officielle du contrat')],
          ['la reconduction tacite', b('automatic renewal', 'prolongation automatique du contrat sans signature nouvelle')],
          ['des frais de dossier', b('administrative / setup fees', 'somme ajoutée à l’ouverture du contrat')],
          ['suspendre un forfait', b('to pause / freeze a plan', 'mettre l’abonnement en pause temporairement')],
          ['des frais de rupture', b('early termination fees', 'pénalité financière si l’on résilie avant la fin prévue')],
        ],
      ),
      doc(
        DOC_ABONNEMENT_COWORKING,
        b('In the Horizon Coworking ad, why should you still question the price and flexibility?', 'Sur l’annonce Coworking Horizon, pourquoi faut-il interroger le prix et la flexibilité ?'),
        [
          b('« Dès 149 € » hides extra tiers, meeting-room limits, setup fees, and notice terms', '« Dès 149 € » masque d’autres paliers, l’accès aux salles de réunion, des frais d’entrée et le préavis'),
          b('Because the ad does not mention whether fiber internet or coffee are provided', 'Parce que l’annonce ne précise pas s’il y a la fibre ou le café'),
          b('Because you must confirm the city where the space is located', 'Parce qu’il faut vérifier dans quelle ville se situe l’espace'),
          b('Because 149 € is always the exact final price including taxes and meeting rooms', 'Parce que cent quarante-neuf euros représente toujours le tarif final tout compris'),
        ],
        {
          timer: 40,
          explain: b('« Dès » means "starting from", and "flexible" never specifies setup fees, taxes (TTC vs HT), meeting-room quotas, or cancellation notice.', '« Dès » indique un prix minimal ; les taxes, quotas de salles, frais de dossier et préavis restent à clarifier.'),
        },
      ),
      hear(
        'L’abonnement à cent quarante-neuf euros hors taxes est sans engagement annuel, mais il exige un préavis écrit de trente jours ainsi que quarante euros de frais de badge.',
        b('Which surprise conditions did the coworking receptionist reveal?', 'Quelles conditions cachées l’hôtesse vient-elle d’annoncer ?'),
        [
          b('The rate is pre-tax, requires 30-day written notice, and adds a 40-euro badge fee', 'Le tarif est hors taxes, demande trente jours de préavis écrit et ajoute quarante euros pour le badge'),
          b('There is a mandatory twelve-month lock-in with no option to cancel early', 'L’engagement obligatoire dure douze mois sans aucune possibilité d’arrêt'),
          b('The 149-euro price includes all taxes and free guest access every day', 'Les cent quarante-neuf euros incluent toutes les taxes et des invités gratuits'),
          b('Notice can be given by phone on the very last day of the month', 'Le préavis peut se donner par téléphone le dernier jour du mois'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('Listen closely to « hors taxes », « préavis écrit de trente jours », and « quarante euros de frais de badge ».', 'Repérez « hors taxes », « préavis écrit de trente jours » et « quarante euros de frais de badge ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Le tarif indiqué s’entend-il toutes taxes comprises et inclut-il la réservation des salles de réunion ?', 'Le tarif indiqué s’entend-il toutes taxes comprises et inclut-il la réservation des salles de réunion ?'),
          b('Vous avez un café et la fibre optique chez Horizon Lyon ?', 'Vous avez un café et la fibre optique chez Horizon Lyon ?'),
          b('C’est bien cent quarante-neuf euros par mois pour tout faire ?', 'C’est bien cent quarante-neuf euros par mois pour tout faire ?'),
          b('Donnez-moi votre brochure tout de suite par téléphone.', 'Donnez-moi votre brochure tout de suite par téléphone.'),
        ],
        {
          fr: 'Quelle relance B2 vérifie avec précision ce que recouvre réellement le tarif affiché ?',
          explain: b('Uses crisp formal inversion (« s’entend-il ») to check VAT/tax status and meeting-room quotas not detailed in the ad.', 'Vérifie avec précision le statut fiscal (TTC) et les quotas réels de salles par inversion formelle.'),
        },
      ),
      sort(
        b('Sort each contract clause into Entry Cost, Usage Rules, or Exit / Renewal.', 'Classez chaque élément du contrat : Frais d’entrée, Règles d’usage ou Sortie / Renouvellement.'),
        [b('Entry Cost', 'Frais d’entrée'), b('Usage Rules', 'Règles d’usage'), b('Exit / Renewal', 'Sortie / Renouvellement')],
        [
          ['Quarante euros de frais de création de badge', 0],
          ['Quotas d’heures en salle de réunion privée', 1],
          ['Préavis de trente jours avant la date anniversaire', 2],
          ['Dépôt de garantie encaissé à la signature', 0],
          ['Reconduction tacite d’un mois sur l’autre', 2],
          ['Suspension possible pendant quatre semaines l’été', 1],
        ],
      ),
      gap(
        P.completeText,
        'J’aimerais vérifier si l’offre comporte un ___ minimal et quel délai de ___ est exigé pour éviter la ___ tacite.',
        [['engagement'], ['préavis'], ['reconduction']],
        {
          choices: [
            ['engagement', 'café', 'remorquage'],
            ['préavis', 'horaire', 'badge'],
            ['reconduction', 'réservation', 'visite'],
          ],
          explain: b('Exact B2 contract sequence: « engagement minimal », « délai de préavis », and « reconduction tacite ».', 'Enchaînement exact des clauses contractuelles : engagement, préavis et reconduction tacite.'),
        },
      ),
      ord(
        P.order,
        'Sous quel délai faut-il envoyer son préavis écrit ?',
        {
          tr: b('How far in advance must one send written notice?', 'Sous quel délai faut-il envoyer son préavis écrit ?'),
          extra: ['jamais'],
          explain: b('Prepositional interrogative « Sous quel délai » + impersonal inversion « faut-il » + « envoyer son préavis écrit ? ».', 'Question précise : « Sous quel délai » + inversion « faut-il » + complément.'),
        },
      ),
      conj(
        'résilier',
        b('Present & conditional (cancelling a contract politely)', 'Présent et conditionnel (mettre fin à un contrat)'),
        [
          ['je', 'résilie'],
          ['vous', 'résiliez'],
          ['on', 'résilierait'],
          ['nous', 'résilions'],
          ['ils', 'résilient'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb ending in -ier: watch the conditional « on résilierait » with -ie- kept before -rait.', 'Verbe en -ier : conservez bien le « e » muet au conditionnel (« on résilierait »).'),
        },
      ),
      say(
        'Le tarif annoncé est-il toutes taxes comprises, et quel préavis exigez-vous pour résilier sans pénalité ?',
        b('Does the advertised rate include all taxes, and what notice period do you require to cancel without penalty?', 'Le tarif annoncé est-il toutes taxes comprises, et quel préavis exigez-vous pour résilier sans pénalité ?'),
        { tip: b('Articulate "est-il" clearly and stress "sans pénalité" politely.', 'Liez nettement « est-il » et gardez un ton courtois sur « sans pénalité ».') },
      ),
    ],
    [
      b('Always question vague ad terms like « dès » (starting at) and « flexible ».', 'Ne prenez jamais « dès » ou « flexible » pour acquis : vérifiez taxes, paliers et frais cachés.'),
      b('Check entry fees, usage quotas, pause rules, and cancellation notice in every subscription call.', 'Vérifiez frais d’ouverture, quotas réels, mise en pause et préavis écrit.'),
      b('Replace telegraphic fragments with full indirect or inverted B2 questions.', 'Remplacez les questions sèches par des tournures indirectes ou des inversions fluides.'),
    ],
    [
      ['hors taxes (HT)', b('before / excluding tax', 'montant auquel la TVA ou les taxes doivent encore s’ajouter')],
      ['un préavis', b('advance cancellation notice', 'délai légal ou contractuel pour avertir avant de quitter')],
      ['la reconduction tacite', b('automatic contract renewal', 'renouvellement automatique faute de refus écrit')],
      ['des frais de dossier', b('administrative / setup fee', 'somme perçue à l’ouverture du contrat')],
      ['résilier sans pénalité', b('to cancel without penalty', 'mettre fin au contrat sans payer d’indemnité')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eoa-07-l3-roadside-repair-warranties', 'tef26-eoa-07-l3-depannage-et-garanties'],
    b('Live call clinic: roadside assistance & warranties', 'Appel simulé : dépannage routier et garanties'),
    b('Run an audio-only Section A call on roadside assistance and mechanical warranties, probing exclusions and loaner cars.', 'Mener un appel audio de section A sur l’assistance routière et les garanties mécaniques en vérifiant exclusions et véhicule de prêt.'),
    [
      b('Identify hidden exclusions in roadside assistance and extended warranty notices', 'Repérer les exclusions typiques d’une notice d’assistance ou de garantie'),
      b('Follow an audio-only phone call while probing labor coverage, response time, and loaner cars', 'Suivre un appel audio seul en posant des relances précises sur main-d’œuvre, délai et prêt'),
      b('Dictate and pronounce complex warranty phrases accurately', 'Écrire sous la dictée et prononcer des formules précises sur la garantie'),
    ],
    13,
    [
      card(
        b('What to verify behind "assistance & warranty included"', 'Ce qu’il faut vérifier derrière une garantie ou un dépannage'),
        b(
          'Warranty ads sound reassuring, yet real coverage hinges on four concrete limits: **franchise kilométrique** (does towing apply at zero km from home?), **pièces et main-d’œuvre** (are labor and diagnostics covered?), **plafond d’indemnisation** (maximum payout), and **véhicule de prêt** (loaner car during repair).',
          'Une annonce de garantie rassure vite, mais tout dépend de quatre limites : la **franchise kilométrique** (dépannage dès zéro kilomètre ?), les **pièces et la main-d’œuvre**, le **plafond annuel de remboursement** et le **véhicule de remplacement**.',
        ),
        {
          ex: [
            ['La garantie couvre-t-elle à la fois les pièces et la main-d’œuvre en atelier ?', b('Does the warranty cover both parts and labor in the repair shop?', 'Vérifie que les heures de mécanique ne restent pas à votre charge.')],
            ['L’assistance intervient-elle dès zéro kilomètre, même si la panne survient devant chez moi ?', b('Does assistance respond from zero kilometers, even if the breakdown happens outside my home?', 'Évite le piège classique de la franchise à cinquante kilomètres.')],
            ['Prévoyez-vous un véhicule de remplacement si l’immobilisation dépasse quarante-huit heures ?', b('Do you provide a replacement vehicle if downtime exceeds forty-eight hours?', 'Vérifie la mobilité pendant la réparation.')],
          ],
        },
      ),
      doc(
        DOC_DEPANNAGE_GARANTIE,
        b('Read the Garantie Sérénité Auto Plus notice. Which TWO details are completely missing?', 'Lisez la notice Garantie Sérénité Auto Plus. Quelles DEUX informations manquent totalement ?'),
        [
          b('Annual fee, waiting period, excluded wear parts, and towing distance cap', 'Le tarif annuel, le délai de carence, les pièces d’usure exclues et le plafond de remorquage'),
          b('Which two regions are covered and whether towing goes to an approved garage', 'Les régions couvertes et le remorquage vers un atelier agréé'),
          b('How to contact customer service and what type of coverage is advertised', 'Comment joindre le service client et l’objet général du contrat'),
          b('Whether the policy targets mechanical breakdowns and roadside help', 'Si le contrat concerne les pannes mécaniques et l’assistance routière'),
        ],
        {
          timer: 40,
          explain: b('Québec/Ontario, approved repair shop, and phone contact are stated; price, waiting period (carence), exclusions, and towing limits are missing.', 'Québec/Ontario, atelier agréé et contact téléphonique sont écrits ; prix, carence, exclusions et plafond manquent.'),
        },
      ),
      dlg(
        b('Audio phone call: Garantie Sérénité Auto Plus', 'Appel téléphonique : Garantie Sérénité Auto Plus'),
        b('Listen carefully to the customer advisor on the phone. Ask natural B2 follow-ups and verify every hidden warranty limit.', 'Écoutez le conseiller au téléphone. Posez des questions B2 ciblées pour vérifier les limites de la garantie.'),
        [['Vous', 'f'], ['Conseiller Marc', 'm']],
        [
          [0, { options: ['Bonjour Monsieur, je vous appelle au sujet de votre notice Garantie Sérénité Auto Plus. Auriez-vous quelques minutes pour me renseigner ?', 'Allô, c’est couvert au Québec et en Ontario votre contrat de dépannage ?', 'Salut Marc, combien ça coûte ton assurance de remorquage ?'], explain: b('Open formally with vous and polite conditional « Auriez-vous quelques minutes… » without repeating printed regions.', 'Ouverture formelle au vouvoiement avec « Auriez-vous quelques minutes… » sans répéter les régions écrites.') }],
          [1, 'Bonjour Madame, oui tout à fait, je vous écoute avec plaisir. Que souhaitez-vous vérifier sur notre formule ?', 'Hello Madam, yes of course, I am listening gladly. What would you like to check about our plan?'],
          [0, { options: ['J’aimerais d’abord savoir quel est le tarif annuel et si l’assistance intervient dès zéro kilomètre de mon domicile.', 'Vous remorquez la voiture vers un atelier agréé ou pas ?', 'Pouvez-vous me dire si c’est une bonne garantie pour la panne mécanique ?'], explain: b('Probe two missing facts smoothly: annual cost and zero-kilometer threshold.', 'Interrogez sur deux points absents : tarif annuel et assistance dès zéro kilomètre.') }],
          [1, 'Le forfait coûte deux cent quarante dollars par an, mais attention, le remorquage gratuit ne s’applique qu’à partir de trente kilomètres de chez vous.', 'The plan costs two hundred forty dollars a year, though note that free towing only applies starting thirty kilometers from your home.'],
          [0, { options: ['D’accord, c’est une précision importante. Et concernant l’atelier, les pièces d’usure sont-elles exclues et la main-d’œuvre est-elle incluse ?', 'Deux cent quarante dollars, c’est trop cher pour trente kilomètres !', 'Donc vous intervenez à Québec et en Ontario gratuitement ?'], explain: b('Acknowledge the 30 km rule calmly (« c’est une précision importante ») then check wear-part exclusions and labor coverage.', 'Accusez réception avec calme puis vérifiez l’exclusion des pièces d’usure et la main-d’œuvre.') }],
          [1, 'La main-d’œuvre est bien remboursée jusqu’à mille cinq cents dollars par panne, mais les freins et la batterie restent considérés comme des pièces d’usure.', 'Labor is reimbursed up to one thousand five hundred dollars per breakdown, though brakes and the battery are still treated as wear parts.'],
          [0, { options: ['C’est très clair, je vous remercie pour toutes ces précisions. Je vais comparer avant de souscrire. Bonne fin de journée, Monsieur.', 'D’accord, salut et merci beaucoup pour votre réponse sur les freins !', 'Excusez-moi, quel est votre numéro de téléphone, c’est lequel déjà ?'], explain: b('Close politely with gratitude and a realistic B2 decision (« Je vais comparer avant de souscrire »).', 'Concluez avec courtoisie en remerciant et en indiquant que vous allez comparer.') }],
        ],
        true,
      ),
      hear(
        'Attention, l’assistance comporte un délai de carence de quinze jours après la signature, et le prêt d’une voiture n’est accordé que si la réparation dure plus de quarante-huit heures.',
        b('What two conditions must a driver satisfy to receive full coverage?', 'Quelles deux conditions doivent être réunies selon l’agent ?'),
        [
          b('Wait 15 days after signing before coverage begins, and wait over 48 hours of repair for a loaner car', 'Attendre quinze jours après la signature et dépasser quarante-huit heures d’immobilisation pour avoir un prêt'),
          b('Pay fifteen dollars per day for a loaner car available from the very first hour', 'Payer quinze dollars par jour pour obtenir un véhicule de prêt dès la première heure'),
          b('Wait forty-eight days after signing and repair only at the dealership', 'Attendre quarante-huit jours après la signature et réparer uniquement chez le concessionnaire'),
          b('Show a valid receipt within fifteen hours of any mechanical incident', 'Présenter une facture dans les quinze heures suivant chaque panne mécanique'),
        ],
        {
          voice: 'm2',
          timer: 30,
          explain: b('« Délai de carence de quinze jours » = 15-day waiting period; « plus de quarante-huit heures » = repair threshold for a loaner car.', 'Repérez « délai de carence de quinze jours » et « plus de quarante-huit heures » pour le prêt.'),
        },
      ),
      dict(
        'La garantie couvre-t-elle à la fois les pièces et la main-d’œuvre en atelier ?',
        {
          voice: 'f2',
          hint: b('Watch the hyphen in « couvre-t-elle », the apostrophe in « main-d’œuvre », and the œ ligature (oe accepted).', 'Attention au trait d’union dans « couvre-t-elle » et « main-d’œuvre ».'),
        },
      ),
      mc(
        P.meaning,
        [
          b('A mandatory waiting period after signing during which breakdowns are not yet covered', 'Une période après la signature pendant laquelle la garantie ne s’applique pas encore'),
          b('An automatic refund sent to the customer after fifteen days without a breakdown', 'Un remboursement automatique versé au client après quinze jours sans panne'),
          b('The number of kilometers a tow truck drives before reaching the highway', 'La distance parcourue par la dépanneuse avant d’arriver sur l’autoroute'),
          b('A fee charged when a customer cancels a car-sharing reservation on time', 'Des frais facturés lorsqu’un client annule une réservation à temps'),
        ],
        {
          fr: 'Dans un contrat d’assurance ou de garantie, que signifie « un délai de carence » ?',
          explain: b('« Délai de carence » is the waiting period between contract signature and active coverage.', 'Le délai de carence désigne la période d’attente avant la prise d’effet réelle des garanties.'),
        },
      ),
      sort(
        b('Sort each item into Covered by Standard Warranty vs Typically Excluded (verify carefully!).', 'Classez chaque élément : Généralement couvert vs Souvent exclu (à vérifier).'),
        [b('Typically covered', 'Généralement couvert'), b('Often excluded (must check!)', 'Souvent exclu (à vérifier !)')],
        [
          ['Panne de boîte de vitesses ou moteur', 0],
          ['Plaquettes de frein et pneus (pièces d’usure)', 1],
          ['Remorquage au-delà de la franchise kilométrique', 0],
          ['Panne survenue pendant le délai de carence', 1],
          ['Main-d’œuvre en atelier agréé jusqu’au plafond', 0],
          ['Batterie déchargée par oubli des phares', 1],
        ],
      ),
      gap(
        P.completeText,
        'J’aimerais vérifier si la garantie ___ les pièces d’usure et à partir de ___ heures d’immobilisation vous fournissez un ___ de prêt.',
        [['exclut'], ['combien d’'], ['véhicule']],
        {
          choices: [
            ['exclut', 'répare', 'remorque'],
            ['combien d’', 'quelles', 'comment'],
            ['véhicule', 'dossier', 'montant'],
          ],
          explain: b('« Exclut les pièces d’usure », « combien d’heures », and « un véhicule de prêt ».', 'Tournures exactes : « exclut les pièces d’usure », « combien d’heures » et « un véhicule de prêt ».'),
        },
      ),
      ord(
        P.order,
        'Y a-t-il un délai de carence après la signature ?',
        {
          tr: b('Is there a waiting period after signing?', 'Y a-t-il un délai de carence après la signature ?'),
          extra: ['est-ce'],
          explain: b('Formal inverted question « Y a-t-il » + noun phrase « un délai de carence après la signature ? ».', 'Inversion soignée « Y a-t-il » suivie de « un délai de carence après la signature ? ».'),
        },
      ),
      say(
        'D’accord, je note la franchise de trente kilomètres. Et les pièces d’usure sont-elles exclues du remboursement ?',
        b('Okay, I note the thirty-kilometer deductible. And are wear parts excluded from reimbursement?', 'D’accord, je note la franchise de trente kilomètres. Et les pièces d’usure sont-elles exclues du remboursement ?'),
        { tip: b('Acknowledge the first detail briskly, then raise your voice politely on "sont-elles".', 'Accusez réception calmement puis marquez l’interrogation sur « sont-elles ». ') },
      ),
    ],
    [
      b('Test four pillars on every warranty ad: 0 km threshold, parts vs labor, waiting period, and loaner car.', 'Vérifiez quatre points sur toute garantie : seuil zéro kilomètre, pièces/main-d’œuvre, carence et prêt.'),
      b('Listen for exceptions starting with « attention », « sauf », or « à l’exclusion de ».', 'Repérez les restrictions annoncées par « attention », « sauf » ou « à l’exclusion de ».'),
      b('Acknowledge exclusions neutrally (« C’est une précision importante ») without arguing aggressively.', 'Réagissez avec mesure face aux limites (« C’est une précision importante ») pour rester professionnel.'),
    ],
    [
      ['un délai de carence', b('a waiting period before coverage begins', 'période initiale où le contrat est signé mais pas encore actif')],
      ['les pièces d’usure', b('wear-and-tear parts (brakes, battery, tires)', 'composants qui s’usent naturellement et sont souvent exclus')],
      ['la main-d’œuvre', b('labor / technician work cost', 'coût du temps de travail du réparateur')],
      ['un véhicule de prêt', b('a loaner / courtesy vehicle', 'voiture mise à disposition pendant la réparation')],
      ['un atelier agréé', b('an approved / authorized repair shop', 'garage reconnu par l’assureur ou le constructeur')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eoa-07-l4-disputes-cancellation-recourse', 'tef26-eoa-07-l4-litiges-retractation-et-recours'],
    b('Disputes, cooling-off periods & consumer recourse', 'Litiges, rétractation et recours en cas de problème'),
    b('Handle vague sales agents by probing cooling-off rights, refunds, and written confirmation in formal B2 calls.', 'Gérer un interlocuteur évasif en vérifiant droit de rétractation, remboursement et preuve écrite au niveau B2.'),
    [
      b('Ask precise questions on withdrawal rights, refund timelines, and dispute escalation', 'Interroger sur le délai de rétractation, le remboursement et le médiateur en cas de litige'),
      b('Push back politely when an agent gives vague verbal assurances without written proof', 'Relancer avec tact lorsque l’agent reste flou ou refuse une confirmation écrite'),
      b('Deliver three distinct B2 spoken turns covering indirect questions, follow-ups, and recourse', 'Produire trois prises de parole B2 fluides : question indirecte, relance et recours'),
    ],
    13,
    [
      tip(
        b('Never accept vague "don’t worry" answers in B2 Section A!', 'Ne vous contentez jamais d’un « ne vous inquiétez pas » flou'),
        b(
          'In upper-B2 simulations, the examiner sometimes plays an **evasive seller** (*« Ne vous en faites pas, on s’arrange toujours »*). A B1 caller moves on; a **B2 caller follows up politely** to ask for **written confirmation**, exact **refund timelines** (*délai de remboursement*), **cooling-off rights** (*délai de rétractation*), and **written recourse** (*médiateur / service réclamations*).',
          'En simulation B2, l’examinateur joue parfois un **vendeur évasif** (*« Ne vous inquiétez pas, on s’arrange toujours »*). Au lieu de passer à autre chose, un candidat **B2 relance poliment** pour exiger une **confirmation écrite**, un **délai de remboursement**, un **délai de rétractation** et la voie de **recours**.',
        ),
      ),
      flash(
        b('Disputes, refunds & consumer protection lexis', 'Vocabulaire des litiges, remboursements et recours'),
        [
          ['un délai de rétractation', b('a cooling-off / withdrawal period', 'nombre de jours légaux pour annuler sans motif')],
          ['une confirmation écrite', b('written confirmation', 'preuve par courriel ou contrat précisant les promesses orales')],
          ['un remboursement intégral', b('a full refund', 'restitution totale de la somme versée')],
          ['en cas de litige', b('in the event of a dispute', 'si un désaccord survient entre le client et l’entreprise')],
          ['un devis détaillé', b('an itemized quote / estimate', 'document écrit chiffrant chaque prestation avant travaux')],
          ['un médiateur de la consommation', b('a consumer ombudsman / mediator', 'tiers neutre aidant à résoudre un désaccord commercial')],
        ],
      ),
      doc(
        DOC_CONTRAT_ELECTRO,
        b('Before buying a refurbished washing machine from Atelier Électro-Confiance, what contractual check matters most?', 'Avant d’acheter un appareil reconditionné à l’Atelier Électro-Confiance, que faut-il vérifier en priorité ?'),
        [
          b('What the extended warranty covers, whether a refund or repair applies, and return fees', 'Ce que couvre la garantie étendue, si elle prévoit réparation ou remboursement, et les frais de retour'),
          b('Whether delivery occurs within 48 hours in the Québec region', 'Si la livraison se fait sous quarante-huit heures dans la région de Québec'),
          b('Whether the shop sells new cars or refurbished appliances', 'Si le magasin vend des voitures neuves ou des appareils reconditionnés'),
          b('Whether you can contact after-sales service by phone', 'Si l’on peut joindre le service après-vente par téléphone'),
        ],
        {
          timer: 40,
          explain: b('48-hour delivery, Québec area, refurbished appliances, and phone support are printed; scope of warranty, refund vs voucher, and return transport fees are missing.', 'Livraison sous 48 h, région de Québec et reconditionné sont écrits ; portée de la garantie, remboursement et frais de retour manquent.'),
        },
      ),
      dlg(
        b('Tough B2 phone call: handling an evasive after-sales agent', 'Appel B2 exigeant : relancer un service après-vente évasif'),
        b('The seller tries to reassure you with vague promises. Politely insist on exact figures, written proof, and return conditions.', 'Le vendeur donne des réponses vagues. Insistez avec tact pour obtenir chiffres précis, écrit et conditions de retour.'),
        [['Vous', 'm'], ['Vendeuse Claire', 'f']],
        [
          [0, 'Bonjour Madame, je vous appelle concernant votre annonce pour l’électroménager reconditionné. Pourriez-vous me préciser la durée exacte de votre garantie étendue ?', 'Hello Madam, I am calling about your ad for refurbished appliances. Could you specify the exact length of your extended warranty?'],
          [1, 'Bonjour Monsieur ! Oh, ne vous inquiétez pas pour la garantie, nos clients sont très satisfaits et on trouve toujours un terrain d’entente si jamais quelque chose arrive.', 'Hello Sir! Oh, do not worry about the warranty, our clients are very happy and we always work something out if anything happens.'],
          [0, { options: ['Je comprends bien, mais pourriez-vous tout de même me préciser par écrit la durée exacte de cette garantie et si le déplacement à domicile est compris ?', 'D’accord, si vos clients sont très satisfaits, cela me suffit entièrement !', 'Alors vous livrez bien sous quarante-huit heures dans la région de Québec ?'], explain: b('Never accept vague reassurance: acknowledge politely (« Je comprends bien, mais… ») and request written duration and home-visit terms.', 'N’acceptez pas le flou : reconnaissez avec tact et exigez la durée écrite et les frais de déplacement.') }],
          [1, 'Officiellement, la garantie écrite dure douze mois sur les pièces, mais en cas de panne à domicile, la main-d’œuvre et le déplacement restent à votre charge.', 'Officially, the written warranty lasts twelve months on parts, though in a home breakdown, labor and the call-out fee remain at your expense.'],
          [0, { options: ['Merci de cette précision. Et si l’appareil tombe en panne dès la première semaine, disposez-vous d’un délai de rétractation ou d’un remboursement intégral ?', 'Ah bon, donc les pièces ne sont garanties que douze mois seulement ?', 'C’est vraiment inacceptable, vous êtes franchement malhonnêtes avec tous vos clients !'], explain: b('Stay calm and probe cooling-off rights and full-refund protection if the item fails early.', 'Restez courtois et vérifiez le droit de rétractation ainsi que le remboursement en cas de panne immédiate.') }],
          [1, 'Vous avez quatorze jours pour vous rétracter, mais les frais de retour par transporteur restent malheureusement à la charge de l’acheteur.', 'You have fourteen days to withdraw, though carrier return fees unfortunately remain at the buyer’s expense.'],
          [0, { options: ['Très bien, j’ai maintenant tous les éléments pour décider. Pourriez-vous m’envoyer le contrat type par courriel ? Merci beaucoup et bonne journée.', 'Parfait, envoyez-moi l’appareil tout de suite même sans contrat écrit !', 'C’est beaucoup trop compliqué pour moi, au revoir Madame et merci !'], explain: b('Finish like a sharp B2 consumer: ask for the sample contract by email and close warmly.', 'Concluez en B2 : demandez le contrat type par courriel et remerciez poliment.') }],
        ],
        true,
      ),
      hear(
        'En cas de désaccord persistant, le client doit d’abord écrire une réclamation recommandée sous trente jours avant de saisir gratuitement le médiateur de la consommation.',
        b('What dispute resolution procedure is described here?', 'Quelle procédure de règlement d’un litige est décrite ici ?'),
        [
          b('Send a registered complaint within 30 days first, then contact the free consumer ombudsman', 'Envoyer d’abord une réclamation recommandée sous trente jours puis saisir gratuitement le médiateur'),
          b('Call the mediator on day one without writing to the company', 'Appeler le médiateur dès le premier jour sans écrire à l’entreprise'),
          b('Pay a thirty-dollar fee to open a dispute with customer support', 'Payer trente dollars de frais pour déposer un dossier de réclamation'),
          b('Return the appliance without notice after thirty days to get an instant refund', 'Rendre l’appareil sans prévenir après trente jours pour être remboursé sur place'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('Two clear steps: « d’abord écrire une réclamation recommandée sous trente jours », then « saisir gratuitement le médiateur ».', 'Deux étapes claires : réclamation recommandée sous trente jours, puis médiateur gratuit.'),
        },
      ),
      mc(
        P.best,
        [
          b('Pourriez-vous me confirmer par écrit le délai exact de remboursement en cas d’annulation ?', 'Pourriez-vous me confirmer par écrit le délai exact de remboursement en cas d’annulation ?'),
          b('Promettez-moi que vous allez me rembourser vite si ça ne marche pas.', 'Promettez-moi que vous allez me rembourser vite si ça ne marche pas.'),
          b('Pourquoi vous cachez toujours les vraies conditions aux clients ?', 'Pourquoi vous cachez toujours les vraies conditions aux clients ?'),
          b('Je veux savoir si vous livrez vraiment sous quarante-huit heures.', 'Je veux savoir si vous livrez vraiment sous quarante-huit heures.'),
        ],
        {
          fr: 'Comment demander une garantie de remboursement claire sans agressivité au niveau B2 ?',
          explain: b('Polite conditional « Pourriez-vous me confirmer par écrit… » + exact focus on refund timeline.', 'Formule ferme et courtoise : demander une confirmation écrite du délai exact de remboursement.'),
        },
      ),
      gap(
        P.completeText,
        'En cas de ___ , j’aimerais savoir si vous envoyez un ___ détaillé avant l’intervention et quel est le délai de ___ après livraison.',
        [['litige'], ['devis'], ['rétractation']],
        {
          choices: [
            ['litige', 'stationnement', 'café'],
            ['devis', 'préavis', 'permis'],
            ['rétractation', 'kilométrage', 'bricolage'],
          ],
          explain: b('Key B2 consumer rights: « en cas de litige », « un devis détaillé », and « délai de rétractation ».', 'Trois notions clés : en cas de litige, devis détaillé et délai de rétractation.'),
        },
      ),
      ord(
        P.order,
        'Les frais de retour restent-ils à la charge de l’acheteur ?',
        {
          tr: b('Do return shipping costs remain at the buyer’s expense?', 'Les frais de retour restent-ils à la charge de l’acheteur ?'),
          extra: ['jamais'],
          explain: b('Plural subject « Les frais de retour » + complex inversion « restent-ils » + « à la charge de l’acheteur ? ».', 'Inversion complexe B2 : sujet nominal repris par « -ils » après le verbe (« restent-ils »).'),
        },
      ),
      conj(
        'rembourser',
        b('Future & conditional (promises and hypothetical refunds)', 'Futur et conditionnel (délais de remboursement)'),
        [
          ['vous', 'rembourserez'],
          ['l’agence', 'rembourserait'],
          ['nous', 'rembourserons'],
          ['elles', 'rembourseraient'],
          ['je', 'rembourserais'],
        ],
        {
          given: [0, 2],
          explain: b('Conditional uses -rait / -raient / -rais on the future stem rembourser- to check hypothetical cases.', 'Le conditionnel emploie le radical du futur rembourser- pour examiner les cas hypothétiques.'),
        },
      ),
      say(
        'Je comprends votre argument, mais pourriez-vous tout de même me confirmer par écrit ce qui reste exclu du contrat ?',
        b('I understand your point, but could you still confirm in writing what remains excluded from the contract?', 'Je comprends votre argument, mais pourriez-vous tout de même me confirmer par écrit ce qui reste exclu du contrat ?'),
        { tip: b('Keep a calm, respectful tone on "Je comprends votre argument, mais..." so you sound firm yet courteous.', 'Adoucissez l’insistance par « Je comprends votre argument, mais » pour rester diplomatique.') },
      ),
      say(
        'En cas de panne dès la première semaine, prévoyez-vous un échange immédiat ou un remboursement intégral ?',
        b('In the event of a breakdown in the first week, do you provide an immediate exchange or a full refund?', 'En cas de panne dès la première semaine, prévoyez-vous un échange immédiat ou un remboursement intégral ?'),
        { tip: b('Give a clear pause before "prévoyez-vous" and stress the two options evenly.', 'Marquez une pause nette avant « prévoyez-vous » et détachez les deux solutions.') },
      ),
      say(
        'Pourriez-vous me préciser quel service contacter en cas de litige et si le recours à un médiateur est gratuit ?',
        b('Could you clarify which department to contact in a dispute and whether using a mediator is free?', 'Pourriez-vous me préciser quel service contacter en cas de litige et si le recours à un médiateur est gratuit ?'),
        { tip: b('Keep both indirect questions smooth and steady until the final rising tone.', 'Gardez un débit régulier sur les deux parties de la phrase jusqu’à la montée finale.') },
      ),
    ],
    [
      b('Push back diplomatically against vague reassurance: ask for written contracts and itemized quotes.', 'Insistez poliment face au flou : exigez devis détaillé, contrat type et confirmation écrite.'),
      b('Distinguish cooling-off return rights from warranty repairs, and check who pays return shipping.', 'Distinguez rétractation et garantie, et vérifiez qui paie les frais de retour ou de déplacement.'),
      b('Know the B2 dispute formula: written complaint first, free consumer mediator if unresolved.', 'Maîtrisez le recours B2 : réclamation écrite d’abord, médiateur gratuit en cas de blocage.'),
    ],
    [
      ['un délai de rétractation', b('a cooling-off withdrawal period', 'délai légal pour annuler un achat à distance sans justification')],
      ['à la charge de', b('at the expense of', 'payé directement par la personne concernée')],
      ['un devis détaillé', b('an itemized quote', 'estimation écrite du coût avant réparation')],
      ['une confirmation écrite', b('written confirmation', 'engagement formalisé par courriel ou document')],
      ['un litige', b('a dispute / conflict', 'désaccord officiel sur l’application d’un contrat')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eoa-07-l5-devoir-note-tef', 'tef26-eoa-07-l5-devoir-note-tef'],
    b('Graded TEF Assignment: EO Section A B2 Contract Call', 'Devoir noté type TEF : appel B2 contrats et garanties'),
    b('Complete your graded B2 TEF Section A assignment on a long-term electric cargo-bike rental contract.', 'Réussir le devoir noté type TEF Section A (B2) sur un contrat annuel de location de vélo-cargo électrique.'),
    [
      b('Identify contractual blind spots in a dense mobility-subscription ad under timed prep', 'Repérer les clauses manquantes d’un contrat annuel de mobilité sous contrainte de temps'),
      b('Understand exact exclusions, deposits, and cancellation clauses on single audio play', 'Comprendre exclusions, caution et conditions de rupture dès la première écoute'),
      b('Conduct a complete formal vous phone call from greeting to written-contract request', 'Réussir un appel audio complet au vouvoiement jusqu’à la demande de contrat écrit'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section A B2 Phone Inquiry', 'Devoir noté type TEF : EO Section A Appel B2 (Contrats et garanties)'),
        b(
          '**2026 Exam Protocol**: Read the cargo-bike subscription ad under timed preparation, pass the **8 graded B2 comprehension, grammar, and contract-lexis items** (zero penalty on MCQs), then complete the **full audio-only phone call** probing deposit, theft deductible, maintenance, early termination, and written confirmation.',
          '**Protocole TEF 2026** : analysez l’annonce de location sous chrono, validez les **huit épreuves notées B2** (compréhension, grammaire, lexique contractuel, zéro point négatif en QCM), puis menez l’**appel téléphonique audio complet** (caution, franchise vol, entretien, résiliation anticipée et envoi écrit).',
        ),
      ),
      doc(
        DOC_EXAM_VELO_CARGO,
        b('Read DOC_EXAM_VELO_CARGO. Which question targets MISSING contractual obligations instead of printed facts?', 'Lisez l’annonce Vélo-Cargo. Quelle question vise des clauses absentes et non ce qui est déjà écrit ?'),
        [
          b('What are the monthly fee, theft deductible, security deposit, and early-exit penalty?', 'Quel est le tarif mensuel, la franchise en cas de vol, le dépôt de garantie et la pénalité de résiliation ?'),
          b('Is the cargo bike electric and does it come with an approved lock?', 'Le vélo-cargo est-il électrique et fourni avec un antivol homologué ?'),
          b('Does the agency operate in Bordeaux and offer a yearly rental?', 'L’agence se situe-t-elle à Bordeaux et propose-t-elle une location à l’année ?'),
          b('Is periodic maintenance mentioned at a partner workshop?', 'Un entretien périodique est-il mentionné en atelier partenaire ?'),
        ],
        {
          timer: 40,
          explain: b('Electric drive, approved lock, Bordeaux, yearly rental, and partner-shop maintenance mention are printed; price, theft deductible, deposit, and cancellation penalties are missing.', 'Vélo électrique, antivol homologué, Bordeaux, location annuelle et atelier partenaire sont imprimés ; tarif, franchise, caution et rupture manquent.'),
        },
      ),
      hear(
        'L’abonnement annuel revient à soixante-dix-neuf euros par mois avec un engagement de douze mois, mais l’entretien périodique reste facturé en supplément dès la deuxième révision.',
        b('What hidden maintenance and commitment terms did the advisor state?', 'Quelles conditions cachées d’engagement et d’entretien le conseiller a-t-il annoncées ?'),
        [
          b('79 euros/month with a 12-month lock-in, and maintenance is charged extra starting from the second check-up', 'Soixante-dix-neuf euros par mois sur douze mois, et l’entretien devient payant dès la deuxième révision'),
          b('All check-ups are completely free for the entire twelve-month contract', 'Toutes les révisions sont entièrement gratuites pendant les douze mois du contrat'),
          b('79 euros total for the whole year with zero commitment period', 'Soixante-dix-neuf euros pour toute l’année sans aucun engagement'),
          b('Maintenance is free only if you live outside Bordeaux', 'L’entretien est gratuit uniquement si vous habitez hors de Bordeaux'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('« Engagement de douze mois » = 12-month lock-in; « facturé en supplément dès la deuxième révision » = only the first check-up is included.', 'Attention au piège : « proposé » dans l’annonce ne voulait pas dire gratuit à vie ; seule la première révision est incluse.'),
        },
      ),
      hear(
        'En cas de vol sur la voie publique, l’assurance s’applique uniquement si le vélo était attaché à un point fixe par le cadre, avec une franchise de trois cents euros.',
        b('Under what condition is theft covered, and what remains at your expense?', 'À quelle condition le vol est-il couvert et que reste-t-il à votre charge ?'),
        [
          b('Must be locked by the frame to a fixed anchor outdoors, with a 300-euro deductible', 'Le cadre doit être attaché à un point fixe, avec une franchise de trois cents euros'),
          b('Theft is fully reimbursed with zero deductible anywhere in France', 'Le vol est remboursé intégralement sans franchise partout en France'),
          b('Only the wheel needs to be locked, and the deductible is thirty euros', 'Il suffit d’attacher la roue avant, avec trente euros de franchise'),
          b('Theft on public streets is completely excluded from every plan', 'Le vol sur la voie publique est totalement exclu dans toutes les formules'),
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('Listen for both the strict lock condition (« attaché à un point fixe par le cadre ») and the exact deductible (« trois cents euros »).', 'Repérez l’obligation technique (« attaché à un point fixe par le cadre ») et la franchise de trois cents euros.'),
        },
      ),
      mc(
        P.best,
        [
          b('J’aimerais savoir à combien s’élèvent les frais de résiliation anticipée en cas de déménagement professionnel.', 'J’aimerais savoir à combien s’élèvent les frais de résiliation anticipée en cas de déménagement professionnel.'),
          b('Tu me fais payer combien si je rends le vélo avant un an ?', 'Tu me fais payer combien si je rends le vélo avant un an ?'),
          b('Est-ce que le vélo-cargo est robuste et électrique comme écrit dans l’annonce ?', 'Est-ce que le vélo-cargo est robuste et électrique comme écrit dans l’annonce ?'),
          b('Votre assurance vol est vraiment trop sévère, baissez la franchise !', 'Votre assurance vol est vraiment trop sévère, baissez la franchise !'),
        ],
        {
          timer: 30,
          fr: 'Quelle question B2 vérifie les conditions de rupture anticipée avec tact et précision ?',
          explain: b('Formal indirect question (« J’aimerais savoir à combien s’élèvent… ») targeting realistic life events (« déménagement professionnel »).', 'Question indirecte soignée visant un cas concret de résiliation anticipée sans tutoiement ni agressivité.'),
        },
      ),
      gap(
        P.completeText,
        'J’aimerais vérifier si le dépôt de ___ est encaissé dès la signature, ce que ___ l’assurance vol et sous quel ___ je peux résilier.',
        [['garantie'], ['couvre'], ['préavis']],
        {
          choices: [
            ['garantie', 'révision', 'kilométrage'],
            ['couvre', 'stationne', 'pédale'],
            ['préavis', 'montant', 'atelier'],
          ],
          explain: b('Exact B2 contract check: « dépôt de garantie », « ce que couvre l’assurance », and « sous quel préavis ».', 'Trois collocations incontournables : dépôt de garantie, ce que couvre l’assurance et sous quel préavis.'),
        },
      ),
      ord(
        P.order,
        'Pourriez-vous me préciser si la main-d’œuvre est comprise ?',
        {
          tr: b('Could you clarify whether labor is included?', 'Pourriez-vous me préciser si la main-d’œuvre est comprise ?'),
          extra: ['jamais'],
          explain: b('Polite conditional opener « Pourriez-vous me préciser » + indirect clause « si la main-d’œuvre est comprise ? ».', 'Formule B2 : « Pourriez-vous me préciser si… » suivie de l’accord féminin « comprise ».'),
        },
      ),
      conj(
        'devoir',
        b('Present & conditional (contractual obligations)', 'Présent et conditionnel (obligations du contrat)'),
        [
          ['je', 'dois'],
          ['on', 'devrait'],
          ['nous', 'devons'],
          ['vous', 'devez'],
          ['les clients', 'doivent'],
        ],
        {
          given: [2, 3],
          explain: b('Use conditional « devrait » to check hypothetical penalties (« Combien devrait-on payer en cas de retard ? »).', 'Le présent exprime l’obligation ferme ; le conditionnel « devrait » examine un scénario éventuel.'),
        },
      ),
      dict(
        'Pourriez-vous m’envoyer le contrat type par courriel avant que je prenne ma décision ?',
        {
          voice: 'f',
          hint: b('Watch the subjunctive « que je prenne » and the spelling of « courriel ».', 'Attention au subjonctif « que je prenne » après « avant que » et à « courriel ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-A Audio Phone Call: Cargo-Bike Annual Contract', 'Appel noté TEF EO-A : Contrat annuel Vélo-Cargo'),
        b('Conduct a realistic B2 audio phone inquiry with the Bordeaux agency director covering deposit, theft coverage, maintenance, early termination, and written confirmation.', 'Menez l’appel audio B2 complet avec la responsable d’agence : caution, assurance vol, entretien, rupture anticipée et confirmation écrite.'),
        [['Vous', 'm'], ['Directrice Sophie', 'f']],
        [
          [0, { options: ['Bonjour Madame, je vous appelle au sujet de votre annonce pour la location annuelle de vélo-cargo à Bordeaux. Auriez-vous quelques minutes pour préciser les conditions du contrat ?', 'Bonjour ! Est-ce que vous louez des vélos-cargos électriques avec antivol ?', 'Salut Sophie, c’est combien ton vélo pour toute l’année ?'], explain: b('Open politely with vous, context, and conditional availability check, without repeating printed specs.', 'Ouverture polie au vouvoiement avec demande de disponibilité sans répéter les détails déjà imprimés.') }],
          [1, 'Bonjour Monsieur, oui avec grand plaisir, je suis disponible pour répondre à toutes vos questions sur nos formules.', 'Hello Sir, yes gladly, I am available to answer all your questions about our plans.'],
          [0, { options: ['Merci beaucoup. J’aimerais d’abord connaître le tarif mensuel exact, le montant du dépôt de garantie et si celui-ci est encaissé à la signature.', 'Très bien, alors vous êtes situés à Bordeaux et vous proposez un antivol homologué ?', 'Donnez-moi tout de suite le prix et le numéro de votre atelier.'], explain: b('Group missing financial entry conditions smoothly (monthly cost, deposit amount, and whether it is cashed immediately).', 'Regroupez les vérifications financières d’entrée : loyer mensuel, montant et encaissement de la caution.') }],
          [1, 'L’abonnement est de soixante-dix-neuf euros par mois sur douze mois, avec une caution de cinq cents euros simplement préautorisée sur votre carte bancaire.', 'The subscription is seventy-nine euros per month over twelve months, with a five-hundred-euro deposit merely pre-authorized on your bank card.'],
          [0, { options: ['C’est noté, merci. Et concernant l’entretien périodique mentionné sur l’annonce, les pièces d’usure et la main-d’œuvre sont-elles entièrement incluses ?', 'Cinq cents euros ! Non merci, c’est beaucoup trop cher pour moi, au revoir !', 'Donc la caution est préautorisée sur ma carte bancaire, c’est ça ?'], explain: b('Acknowledge cleanly and probe what "periodic maintenance proposed" really covers (parts + labor).', 'Réagissez brièvement puis vérifiez si « entretien périodique proposé » inclut pièces d’usure et main-d’œuvre.') }],
          [1, 'Seule la révision annuelle de sécurité est offerte ; le changement des plaquettes de frein ou des pneus reste facturé au tarif de l’atelier partenaire.', 'Only the annual safety check-up is included; replacing brake pads or tires is still billed at the partner workshop’s rate.'],
          [0, { options: ['D’accord, c’est très utile à savoir. Avant de conclure, pourriez-vous me préciser les frais en cas de résiliation anticipée et m’envoyer les conditions générales par courriel ? Merci beaucoup, bonne journée.', 'Parfait, je passe chercher le vélo demain sans lire les conditions générales !', 'Et vous avez des casques pour les enfants aussi ou pas ?'], explain: b('Probe early-termination penalties, ask for written terms by email, and deliver a warm formal close.', 'Vérifiez la rupture anticipée, demandez les conditions générales par courriel et concluez avec courtoisie.') }],
        ],
        true,
      ),
      say(
        'Je vous remercie vivement pour toutes ces précisions. Pourriez-vous m’adresser le contrat type par courriel afin que je l’étudie tranquillement ? Bonne journée, Madame.',
        b('Thank you very much for all these details. Could you send me the standard contract by email so I can review it calmly? Have a good day, Madam.', 'Je vous remercie vivement pour toutes ces précisions. Pourriez-vous m’adresser le contrat type par courriel afin que je l’étudie tranquillement ? Bonne journée, Madame.'),
        { tip: b('Deliver the closing steadily and clearly, linking "afin que je l’étudie" cleanly.', 'Adoptez un débit posé et chaleureux pour conclure votre appel de cinq minutes avec aisance.') },
      ),
    ],
    [
      b('Audit every B2 service ad across 5 axes: real fees, deductible/deposit, exclusions, cancellation notice, and written proof.', 'Contrôlez cinq axes sur tout contrat B2 : frais réels, franchise/caution, exclusions, préavis et écrit.'),
      b('Combine brief active acknowledgments (« C’est noté, merci ») with smooth indirect follow-ups.', 'Enchaînez réactions brèves (« C’est noté, merci ») et relances indirectes fluides.'),
      b('Always request written general terms (« conditions générales par courriel ») when closing a contractual inquiry.', 'Demandez systématiquement les conditions écrites par courriel en conclusion d’appel.'),
    ],
    [
      ['une caution préautorisée', b('a pre-authorized security hold', 'montant bloqué temporairement sans débit immédiat')],
      ['la résiliation anticipée', b('early contract termination', 'rupture du contrat avant la date d’échéance prévue')],
      ['les conditions générales', b('terms and conditions', 'règlement détaillé complet d’un contrat de service')],
      ['une révision annuelle', b('an annual safety check-up', 'contrôle technique périodique du véhicule')],
      ['étudier tranquillement', b('to review calmly / carefully', 'prendre le temps de lire attentivement avant de signer')],
    ],
  ),
];

export default lessons;
