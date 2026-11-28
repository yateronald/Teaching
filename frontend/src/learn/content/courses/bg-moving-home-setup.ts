import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Getting the keys to a new apartment is exciting—until you have to activate electricity, read the meter, install fibre internet, buy tenant insurance, and report a leaking pipe. This A2 course teaches you the exact French you need to set up your home and handle urgent repairs smoothly.',
    'Recevoir les clés d’un nouvel appartement est une joie… jusqu’au moment d’ouvrir le compteur d’électricité, de souscrire la fibre, de prendre une assurance habitation et de signaler une fuite d’eau. Ce cours A2 vous donne les mots justes pour tout installer et gérer les petits imprévus.',
  ),
  outcomes: [
    b('Open an electricity or gas contract and read your meter accurately', 'Ouvrir un contrat d’électricité ou de gaz et relever le compteur'),
    b('Compare internet plans, book a technician, and get tenant insurance', 'Choisir une box internet, planifier un technicien et souscrire une assurance'),
    b('Report a leak, outage, or broken fixture clearly to your landlord or agency', 'Signaler une fuite, une panne ou un dégât au propriétaire ou à l’agence'),
    b('Distinguish souscrire (sign up) from résilier (cancel) in utility calls', 'Distinguer souscrire et résilier lors des démarches administratives'),
  ],
};

const C = 'bg-moving-home-setup';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['electricity-gas-meter-reading', 'electricite-et-releve-de-compteur'],
    b('Electricity, gas & reading the meter', 'Électricité, gaz et relevé de compteur'),
    b('Open a power contract on moving day and give your meter reading without mistakes.', 'Ouvrir un contrat d’électricité ou de gaz le jour de l’emménagement et transmettre le relevé de compteur.'),
    [
      b('Ask to activate electricity or gas in a new flat', 'Demander la mise en service de l’électricité ou du gaz'),
      b('Read and share meter numbers (le relevé de compteur)', 'Lire et communiquer les chiffres du compteur'),
      b('Check key moving-in terms with the previous tenant or landlord', 'Vérifier les termes clés lors de l’entrée dans le logement'),
    ],
    13,
    [
      card(
        b('Activating power on moving day', 'Mettre en service le compteur'),
        b(
          'Before you move in, contact a supplier to **ouvrir un contrat d’électricité** (or **de gaz**). They will ask for your address, the name of **l’ancien locataire** (previous tenant), the meter number (**le numéro de compteur / PDL**), and **le relevé de compteur** (meter reading).',
          'Avant d’emménager, contactez un fournisseur pour **ouvrir un contrat d’électricité** (ou **de gaz**). On vous demandera votre adresse, le nom de **l’ancien locataire**, le numéro de compteur et **le relevé de compteur** (les chiffres affichés).',
        ),
        {
          table: {
            head: [b('French expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['ouvrir un contrat', b('to open / start a contract', 'démarrer un abonnement')],
              ['la mise en service', b('line / power activation', 'l’activation du compteur')],
              ['le compteur électrique', b('the electricity meter', 'l’appareil qui mesure la consommation')],
              ['relever le compteur', b('to read / note the meter numbers', 'noter les chiffres affichés')],
              ['l’ancien locataire', b('the previous tenant', 'la personne qui habitait là avant')],
            ],
          },
          ex: [
            ['J’emménage vendredi et je voudrais ouvrir un contrat d’électricité.', 'I am moving in on Friday and I would like to open an electricity contract.'],
            ['Je vous donne le relevé du compteur : quatre mille deux cents kilowattheures.', 'I am giving you the meter reading: four thousand two hundred kilowatt-hours.'],
          ],
        },
      ),
      culture(
        b('The Linky smart meter & l’état des lieux', 'Le compteur Linky et l’état des lieux'),
        b(
          'In France, most homes now have a bright-green smart meter called **Linky**. Even when Linky sends readings automatically, always take a photo of the screen during **l’état des lieux d’entrée** (move-in inspection) so you never pay for the previous tenant’s usage.',
          'En France, la majorité des logements ont un compteur vert appelé **Linky**. Même s’il transmet les données automatiquement, prenez toujours une photo de l’écran pendant **l’état des lieux d’entrée** pour éviter toute erreur de facturation.',
        ),
      ),
      flash(
        b('Utilities & meter vocabulary', 'Énergie et compteur'),
        [
          ['emménager', b('to move in', 's’installer dans un nouveau logement')],
          ['le compteur', b('the meter', 'appareil mesurant l’eau, le gaz ou l’électricité')],
          ['relever les chiffres', b('to take down the numbers', 'noter l’index du compteur')],
          ['l’état des lieux', b('move-in / move-out inspection', 'vérification de l’état du logement')],
          ['la facture mensuelle', b('the monthly bill', 'le montant payé chaque mois')],
        ],
      ),
      mc(
        P.best,
        [
          'Bonjour, j’emménage demain et je voudrais mettre en service l’électricité.',
          'Bonjour, je voudrais relever mon ancien locataire demain.',
          'Bonjour, je voudrais éteindre mon contrat d’eau.',
          'Bonjour, je déménage dans l’état des lieux.',
        ],
        {
          fr: 'Vous appelez votre fournisseur d’énergie la veille de votre arrivée :',
          explain: b('Mettre en service l’électricité means activating power in your new home.', 'Mettre en service l’électricité signifie activer la ligne pour votre logement.'),
        },
      ),
      gap(
        P.complete,
        'Pouvez-vous me donner le ___ du compteur et le nom de l’___ locataire pour ouvrir votre contrat ?',
        [['relevé'], ['ancien']],
        {
          choices: [
            ['relevé', 'loyer', 'colis'],
            ['ancien', 'ouvert', 'mensuel'],
          ],
          explain: b('le relevé du compteur = meter reading; l’ancien locataire = the previous tenant.', 'le relevé du compteur = les chiffres ; l’ancien locataire = celui qui part.'),
        },
      ),
      pairs(
        P.match,
        [
          ['emménager', b('to move in', 'arriver dans un nouveau logement')],
          ['relever le compteur', b('to read the meter', 'noter les chiffres du compteur')],
          ['la mise en service', b('activation', 'ouverture de la ligne ou du compteur')],
          ['le locataire', b('the tenant', 'la personne qui loue le logement')],
        ],
      ),
      ord(
        P.order,
        'J’ai pris une photo du compteur pendant l’état des lieux.',
        {
          tr: b('I took a photo of the meter during the move-in inspection.', 'J’ai pris une photo du compteur pendant l’état des lieux.'),
          extra: ['contrat'],
          explain: b('J’ai pris + une photo du compteur + pendant l’état des lieux.', 'J’ai pris + une photo du compteur + pendant l’état des lieux.'),
        },
      ),
      dlg(
        b('Calling the energy provider', 'Appel au fournisseur d’électricité'),
        b('An agent is verifying your details to activate electricity before the weekend.', 'Une conseillère vérifie vos informations pour activer le courant avant le week-end.'),
        [['Conseillère', 'f'], ['Vous', 'm']],
        [
          [0, 'Bonjour ! Pour activer votre compteur, vous avez le relevé d’aujourd’hui ?', b('Hello! To activate your meter, do you have today’s reading?', 'Bonjour ! Pour activer votre compteur, avez-vous le relevé d’aujourd’hui ?')],
          [1, {
            options: [
              'Oui, il affiche trois mille cinq cent quarante kilowattheures.',
              'Oui, il coûte trois mille euros par mois.',
              'Non, j’ai oublié mon passeport dans le compteur.',
            ],
            explain: b('Giving the number displayed (il affiche…) in kilowattheures answers the question clearly.', 'Indiquer le chiffre affiché (il affiche…) en kilowattheures répond précisément.'),
          }],
          [0, 'Très bien. L’électricité est encore active ou elle est coupée ?', b('Very well. Is the electricity still on or is it cut off?', 'Très bien. L’électricité est encore active ou coupée ?')],
          [1, {
            options: [
              'Elle est déjà coupée, donc j’ai besoin d’une mise en service rapide.',
              'Elle est déjà coupée, donc tout fonctionne très bien.',
              'Elle est active, mais j’ai perdu la clé du gaz.',
            ],
            explain: b('Une mise en service rapide requests quick activation when power is off.', 'Une mise en service rapide permet de rétablir le courant vite.'),
          }],
        ],
      ),
      mc(
        b('What should you always do during l’état des lieux regarding utilities?', 'Que faut-il faire pour les compteurs pendant l’état des lieux ?'),
        [
          b('Write down or photograph the meter readings', 'Noter ou photographier les chiffres des compteurs'),
          b('Disconnect the electricity box immediately', 'Débrancher la box internet tout de suite'),
          b('Cancel your tenant insurance right away', 'Résilier l’assurance habitation le jour même'),
          b('Ask the previous tenant to pay your first bill', 'Demander à l’ancien locataire de payer votre mois'),
        ],
        {
          explain: b('Recording the meter numbers ensures you only pay from your move-in date.', 'Noter les chiffres prouve votre consommation réelle dès le premier jour.'),
        },
      ),
    ],
    [
      b('Key steps: ouvrir un contrat, relever le compteur, demander la mise en service.', 'Étapes clés : ouvrir un contrat, relever le compteur, demander la mise en service.'),
      b('Keep a photo of the meter from l’état des lieux d’entrée.', 'Gardez une photo du compteur prise lors de l’état des lieux d’entrée.'),
      b('Know the name of l’ancien locataire to speed up activation.', 'Connaître le nom de l’ancien locataire accélère l’ouverture.'),
    ],
    [
      ['emménager', b('to move in', 'entrer dans un nouveau logement')],
      ['le compteur', b('the meter', 'appareil de mesure')],
      ['le relevé', b('the meter reading', 'chiffres relevés sur le compteur')],
      ['la mise en service', b('activation', 'ouverture du courant ou du gaz')],
      ['l’état des lieux', b('home inspection report', 'inventaire d’entrée ou de sortie')],
    ],
  ),

  lesson(
    C,
    2,
    ['internet-box-tenant-insurance', 'box-internet-et-assurance-habitation'],
    b('Internet box & tenant insurance', 'Box internet et assurance habitation'),
    b('Subscribe to fibre internet, book a technician, and get your mandatory tenant insurance certificate.', 'Souscrire la fibre, fixer un rendez-vous avec un technicien et obtenir son attestation d’assurance habitation.'),
    [
      b('Choose an internet plan and book an installation slot', 'Choisir un forfait fibre et réserver le passage d’un technicien'),
      b('Use souscrire (sign up) vs résilier (cancel) accurately', 'Employer souscrire et résilier sans les confondre'),
      b('Conjugate choisir in the present tense', 'Conjuguer choisir au présent de l’indicatif'),
    ],
    13,
    [
      card(
        b('Fibre internet & tenant insurance', 'Fibre internet et assurance habitation'),
        b(
          'In France, **l’assurance habitation** is mandatory before you get the keys: the landlord asks for **une attestation d’assurance**. For internet, you check **l’éligibilité à la fibre**, **souscrivez un abonnement** (sign up for a plan), and book **le passage d’un technicien** to install **la box**.',
          'En France, **l’assurance habitation** est obligatoire avant la remise des clés : le propriétaire demande **une attestation d’assurance**. Pour internet, vous vérifiez **l’éligibilité à la fibre**, vous **souscrivez un abonnement** et vous fixez **le passage d’un technicien** pour brancher **la box**.',
        ),
        {
          ex: [
            ['Mon logement est éligible à la fibre, je choisis le forfait sans engagement.', 'My apartment is fibre-ready, I am choosing the no-contract plan.'],
            ['Je peux vous envoyer mon attestation d’assurance habitation par e-mail.', 'I can send you my tenant insurance certificate by email.'],
          ],
        },
      ),
      tip(
        b('Souscrire vs résilier', 'Souscrire ou résilier ?'),
        b(
          '**Souscrire un abonnement** = to sign up for a plan (*souscrire une assurance*). **Résilier un abonnement** = to cancel an existing plan (*résilier ma box avant de déménager*). Many French contracts also say **sans engagement** (cancel any time without penalty).',
          '**Souscrire un abonnement** = prendre un nouveau contrat (*souscrire une assurance*). **Résilier un abonnement** = arrêter un contrat existant (*résilier ma box avant le déménagement*). **Sans engagement** signifie que vous pouvez arrêter quand vous voulez.',
        ),
      ),
      flash(
        b('Setup & subscriptions', 'Installation et abonnements'),
        [
          ['un abonnement', b('a subscription / plan', 'un contrat mensuel de service')],
          ['sans engagement', b('no fixed-term contract', 'résiliable à tout moment sans frais')],
          ['une attestation d’assurance', b('an insurance certificate', 'preuve écrite que vous êtes assuré')],
          ['le technicien', b('the technician', 'la personne qui installe la ligne')],
          ['la prise murale', b('the wall socket / outlet', 'l’endroit où l’on branche la box')],
        ],
      ),
      conj(
        'choisir',
        b('present tense', 'présent'),
        [
          ['je', 'choisis'],
          ['tu', 'choisis'],
          ['il / elle', 'choisit'],
          ['nous', 'choisissons'],
          ['vous', 'choisissez'],
          ['ils / elles', 'choisissent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -ir verbs like choisir add -iss- in the plural forms: nous choisissons, vous choisissez, ils choisissent.', 'Les verbes réguliers en -ir comme choisir prennent -iss- au pluriel : nous choisissons, vous choisissez, ils choisissent.'),
        },
      ),
      mc(
        P.best,
        [
          'Oui, j’ai déjà souscrit une assurance habitation, voici l’attestation.',
          'Oui, j’ai déjà résilié mon passeport sur la box.',
          'Oui, mon technicien habite dans l’enveloppe.',
          'Oui, j’ai acheté un compteur sans engagement.',
        ],
        {
          fr: 'L’agence immobilière vous demande si votre appartement est assuré pour la remise des clés :',
          explain: b('Souscrire une assurance habitation and providing l’attestation is the exact required step.', 'Souscrire une assurance habitation et fournir l’attestation répond à l’obligation légale.'),
        },
      ),
      sort(
        b('Sort into Starting a service or Stopping a service.', 'Classez : démarrer un service ou arrêter un service.'),
        [b('Starting / keeping', 'Démarrer / garder'), b('Stopping / changing', 'Arrêter / changer')],
        [
          ['souscrire un forfait fibre', 0],
          ['prendre une assurance habitation', 0],
          ['installer la box internet', 0],
          ['résilier son ancien abonnement', 1],
          ['annuler un contrat', 1],
          ['renvoyer l’ancienne box', 1],
        ],
      ),
      gap(
        P.complete,
        'Nous ___ l’offre sans engagement. Un technicien passe mardi matin pour brancher la ___ sur la prise.',
        [['choisissons'], ['box']],
        {
          choices: [
            ['choisissons', 'résilions', 'signons'],
            ['box', 'facture', 'clé'],
          ],
          explain: b('Nous choisissons = we choose; la box = the internet router.', 'Nous choisissons = verbe choisir à la 1re personne du pluriel ; la box = le boîtier internet.'),
        },
      ),
      dlg(
        b('Booking the fibre installation', 'Prendre rendez-vous pour la fibre'),
        b('You are scheduling a technician visit for your new apartment.', 'Vous fixez le rendez-vous d’installation pour votre nouvel appartement.'),
        [['Vous', 'f'], ['Opérateur', 'm']],
        [
          [0, {
            options: [
              'Bonjour ! Je voudrais souscrire un abonnement fibre pour mon nouvel appartement.',
              'Bonjour ! Je voudrais résilier l’appartement pour la fibre.',
              'Bonjour ! Est-ce que vous vendez des clés d’assurance ?',
            ],
            explain: b('Souscrire un abonnement fibre clearly states you want to sign up for fibre.', 'Souscrire un abonnement fibre exprime clairement le souhait de s’abonner.'),
          }],
          [1, 'Parfait, votre adresse est éligible ! Quel créneau vous arrange pour le passage du technicien ?', b('Great, your address is eligible! Which time slot suits you for the technician visit?', 'Parfait, votre adresse est éligible ! Quel créneau vous arrange pour le technicien ?')],
          [0, {
            options: [
              'Je suis disponible jeudi matin entre huit heures et midi.',
              'Je suis disponible entre huit heures et le compteur.',
              'Je préfère l’attestation sans engagement.',
            ],
            explain: b('Give a clear availability window (créneau) for the technician.', 'Indiquez un créneau horaire précis pour la venue du technicien.'),
          }],
          [1, 'C’est noté pour jeudi matin. Vous recevrez votre box par colis deux jours avant.', b('Noted for Thursday morning. You will receive your router by parcel two days before.', 'C’est noté pour jeudi matin. Vous recevrez votre box par colis deux jours avant.')],
        ],
      ),
      ord(
        P.order,
        'Je dois résilier mon ancien abonnement avant la fin du mois.',
        {
          tr: b('I have to cancel my old plan before the end of the month.', 'Je dois résilier mon ancien abonnement avant la fin du mois.'),
          extra: ['souscrire'],
          explain: b('Je dois + résilier + mon ancien abonnement + avant la fin du mois.', 'Je dois + résilier + mon ancien abonnement + avant la fin du mois.'),
        },
      ),
    ],
    [
      b('Get une attestation d’assurance habitation before receiving your apartment keys.', 'Obtenez une attestation d’assurance habitation avant la remise des clés.'),
      b('souscrire un abonnement (sign up) ≠ résilier un abonnement (cancel).', 'souscrire (s’abonner) ≠ résilier (arrêter).'),
      b('choisir: je choisis, nous choisissons, ils choisissent.', 'choisir : je choisis, nous choisissons, ils choisissent.'),
    ],
    [
      ['souscrire', b('to subscribe / sign up', 'prendre un contrat')],
      ['résilier', b('to cancel a contract', 'mettre fin à un abonnement')],
      ['une attestation', b('a certificate / official proof', 'document prouvant un droit')],
      ['sans engagement', b('no lock-in contract', 'sans durée obligatoire')],
      ['un créneau', b('a time slot', 'une plage horaire disponible')],
    ],
  ),

  lesson(
    C,
    3,
    ['reporting-a-leak-repairs', 'signaler-une-fuite-et-reparations'],
    b('Reporting a leak & urgent repairs', 'Signaler une fuite et des réparations'),
    b('Report a water leak, heating failure, or broken fixture politely and arrange a repair visit.', 'Signaler une fuite d’eau, une panne de chauffage ou un objet cassé poliment et organiser une réparation.'),
    [
      b('Describe common home problems: fuite d’eau, panne, coupure', 'Décrire les incidents courants : fuite d’eau, panne, coupure'),
      b('Contact a landlord or agency clearly with details and photos', 'Contacter le propriétaire ou l’agence avec des précisions et des photos'),
      b('Agree on access and urgent repairs', 'Organiser l’intervention d’un réparateur'),
    ],
    13,
    [
      card(
        b('Reporting a problem at home', 'Signaler un problème dans le logement'),
        b(
          'When something breaks, contact **le propriétaire** (landlord) or **l’agence immobilière** right away. Describe the issue precisely: **Il y a une fuite d’eau sous l’évier** (leak under the sink), **Le chauffage est en panne** (the heating is broken), or **La serrure est bloquée** (the lock is jammed). Offer photos and your availability for **un plombier** or **un réparateur**.',
          'En cas de problème, contactez vite **le propriétaire** ou **l’agence immobilière**. Décrivez la situation : **Il y a une fuite d’eau sous l’évier**, **Le chauffage est en panne**, ou **La serrure est bloquée**. Proposez d’envoyer des photos et vos disponibilités pour **un plombier** ou **un réparateur**.',
        ),
        {
          ex: [
            ['Il y a une petite fuite sous le lavabo de la salle de bains.', 'There is a small leak under the bathroom sink.'],
            ['J’ai coupé l’arrivée d’eau et je vous envoie une photo.', 'I turned off the water supply and I am sending you a photo.'],
          ],
        },
      ),
      trap(
        b('Une fuite, une panne, or une coupure ?', 'Une fuite, une panne ou une coupure ?'),
        b(
          'Use **une fuite** when water or gas escapes (*une fuite d’eau*). Use **une panne** when an appliance stops working (*le chauffe-eau est en panne*). Use **une coupure** when service to the building is cut off (*une coupure d’électricité*).',
          'Utilisez **une fuite** quand l’eau ou le gaz s’échappe (*une fuite d’eau*). Utilisez **une panne** quand un appareil ne marche plus (*le chauffe-eau est en panne*). Utilisez **une coupure** quand le réseau est interrompu (*une coupure d’électricité*).',
        ),
      ),
      flash(
        b('Home repairs vocabulary', 'Pannes et réparations'),
        [
          ['une fuite d’eau', b('a water leak', 'de l’eau qui coule par erreur')],
          ['être en panne', b('to be broken / out of order', 'ne plus fonctionner')],
          ['le plombier', b('the plumber', 'l’artisan qui répare les tuyaux')],
          ['le chauffe-eau', b('the water heater', 'l’appareil qui chauffe l’eau')],
          ['l’évier / le lavabo', b('kitchen sink / bathroom sink', 'vasque pour l’eau courante')],
        ],
      ),
      mc(
        P.best,
        [
          'Il y a une fuite d’eau sous l’évier de la cuisine depuis ce matin.',
          'Il y a une coupure de plombier sous l’évier depuis ce matin.',
          'Le chauffage est un locataire en panne.',
          'La fenêtre est éligible à la fuite.',
        ],
        {
          fr: 'Vous voyez de l’eau couler du tuyau sous votre évier :',
          explain: b('Une fuite d’eau describes water leaking from a pipe or fixture.', 'Une fuite d’eau désigne l’eau qui s’échappe d’un tuyau ou d’un robinet.'),
        },
      ),
      gap(
        P.complete,
        'Le chauffe-eau est en ___ : nous n’avons plus d’eau chaude. Est-ce que vous pouvez envoyer un ___ ?',
        [['panne'], ['plombier']],
        {
          choices: [
            ['panne', 'fuite', 'coupure'],
            ['plombier', 'compteur', 'contrat'],
          ],
          explain: b('être en panne = to be broken; un plombier = a plumber.', 'être en panne = ne plus fonctionner ; un plombier = le professionnel de l’eau et du chauffage.'),
        },
      ),
      pairs(
        P.match,
        [
          ['couper l’eau', b('to shut off the water', 'fermer le robinet principal')],
          ['le robinet', b('the tap / faucet', 'ce qui contrôle l’écoulement de l’eau')],
          ['le propriétaire', b('the landlord / owner', 'la personne qui possède le bien')],
          ['une fuite', b('a leak', 'un écoulement involontaire')],
        ],
      ),
      dlg(
        b('Calling the rental agency', 'Appeler l’agence immobilière'),
        b('Water is dripping under your kitchen sink and you want a plumber sent over.', 'De l’eau goutte sous l’évier de votre cuisine et vous demandez l’envoi d’un plombier.'),
        [['Vous', 'm'], ['Gestionnaire', 'f2']],
        [
          [0, 'Bonjour madame, je suis le locataire du troisième étage. Je vous appelle parce qu’il y a une fuite d’eau sous l’évier.', b('Hello madam, I am the tenant on the third floor. I am calling because there is a water leak under the sink.', 'Bonjour madame, je suis le locataire du 3e. Je vous appelle car il y a une fuite d’eau sous l’évier.')],
          [1, 'D’accord, merci de prévenir vite. L’eau coule beaucoup ?', b('Okay, thank you for letting us know quickly. Is water flowing heavily?', 'D’accord, merci de prévenir vite. L’eau coule beaucoup ?')],
          [0, {
            options: [
              'Non, j’ai fermé le robinet d’arrivée et j’ai mis une bassine dessous.',
              'Oui, j’ai souscrit une assurance sous le lavabo.',
              'Non, le technicien fibre a cassé mon compteur.',
            ],
            explain: b('Explaining you shut the valve and placed a basin shows practical, clear communication.', 'Dire que vous avez coupé l’arrivée d’eau et mis une bassine est clair et rassurant.'),
          }],
          [1, 'Parfait. Envoyez-moi deux photos par e-mail, et un plombier vous contactera cet après-midi.', b('Perfect. Send me two photos by email, and a plumber will contact you this afternoon.', 'Parfait. Envoyez-moi deux photos par e-mail, et un plombier vous contactera cet après-midi.')],
        ],
      ),
      ord(
        P.order,
        'J’ai coupé l’eau et je vous envoie une photo.',
        {
          tr: b('I turned off the water and I am sending you a photo.', 'J’ai coupé l’eau et je vous envoie une photo.'),
          extra: ['panne'],
          explain: b('J’ai coupé l’eau + et + je vous envoie une photo.', 'J’ai coupé l’eau + et + je vous envoie une photo.'),
        },
      ),
      write(
        b('Report a leak to your landlord', 'Signaler une fuite à votre propriétaire'),
        b('Write a polite email or text (35–65 words) to your landlord to report a water leak or broken water heater. Say what happened, what precaution you took, and give your availability for a repair visit.', 'Écrivez un message poli (35–65 mots) à votre propriétaire pour signaler une fuite d’eau ou une panne de chauffe-eau. Précisez le problème, ce que vous avez fait par précaution, et vos disponibilités pour la réparation.'),
        35,
        65,
        [
          b('Clear description of the leak or outage', 'Description claire de la fuite ou de la panne'),
          b('Precaution taken or photo offered', 'Précaution prise ou photo proposée'),
          b('Availability given for the repair person', 'Disponibilités indiquées pour le réparateur'),
        ],
        'Bonjour monsieur Martin, je me permets de vous écrire parce qu’il y a une fuite d’eau sous l’évier de la cuisine depuis ce matin. J’ai fermé le robinet d’arrivée et je vous joins deux photos. Je suis disponible demain matin et jeudi après-midi pour le passage d’un plombier. Merci d’avance !',
        { phrases: ['il y a une fuite d’eau', 'je vous joins', 'je suis disponible'] },
      ),
    ],
    [
      b('Report issues early to le propriétaire or l’agence immobilière.', 'Prévenez rapidement le propriétaire ou l’agence immobilière.'),
      b('Distinguish une fuite (leak), une panne (breakdown), and une coupure (cut-off).', 'Distinguez une fuite, une panne et une coupure.'),
      b('Always share photos and clear time slots for the repair technician.', 'Joignez des photos et indiquez vos créneaux disponibles.'),
    ],
    [
      ['une fuite d’eau', b('a water leak', 'écoulement d’eau anormal')],
      ['être en panne', b('to be out of order', 'ne plus marcher')],
      ['une coupure', b('a service outage', 'interruption du courant ou de l’eau')],
      ['le plombier', b('the plumber', 'spécialiste des tuyaux et fuites')],
      ['le robinet', b('the tap / valve', 'commande d’arrivée d’eau')],
    ],
  ),
];

export default lessons;
