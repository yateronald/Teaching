import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'A strong first impression turns a new client into a loyal one. Learn how to welcome customers warmly in French, verify their account details without awkwardness, lay out next steps clearly, and follow up calmly when something stalls.',
    'Un bon accueil transforme un nouveau client en client fidèle. Apprenez à recevoir vos clients avec chaleur en français, vérifier leur dossier sans lourdeur, présenter les étapes suivantes et assurer un suivi serein même en cas d’imprévu.',
  ),
  outcomes: [
    b('Greet clients warmly and verify account or contact details politely', 'Accueillir un client avec chaleur et vérifier ses coordonnées poliment'),
    b('Guide newcomers through onboarding steps and clear timelines', 'Expliquer les étapes d’inscription et les délais de manière limpide'),
    b('Reassure worried clients calmly and take ownership of follow-ups', 'Rassurer un client inquiet avec calme et assurer un suivi fiable'),
    b('Use natural service formulas like « avec plaisir » and « revenir vers vous »', 'Employer des formules naturelles comme « avec plaisir » et « revenir vers vous »'),
  ],
};

const C = 'bs-customer-onboarding';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['client-warm-greeting-intake', 'accueil-client-et-verification'],
    b('Warm welcome & checking the file', 'Accueillir avec chaleur et vérifier le dossier'),
    b('Greet clients professionally, ask how to help, and verify their account details smoothly.', 'Saluer un client avec professionnalisme, proposer son aide et contrôler son dossier.'),
    [
      b('Open client conversations warmly using polite vous', 'Ouvrir l’échange client avec chaleur et vouvoiement'),
      b('Verify names, reference numbers, and contact details cleanly', 'Vérifier nom, numéro de client et coordonnées avec tact'),
      b('Ask a client to wait briefly without sounding dismissive', 'Faire patienter un client quelques instants de façon courtoise'),
    ],
    13,
    [
      card(
        b('First contact & file check', 'Premier accueil et vérification'),
        b(
          'In French customer service, warmth goes hand in hand with **vous**. Open with **Bonjour et bienvenue ! En quoi puis-je vous aider ?**, check details gently (**Pourriez-vous me confirmer votre numéro de client ?**), and say **Un instant, je vérifie votre dossier** while looking things up.',
          'Dans la relation client francophone, la chaleur s’appuie toujours sur le **vous**. Ouvrez par **Bonjour et bienvenue ! En quoi puis-je vous aider ?**, vérifiez les données avec douceur (**Pourriez-vous me confirmer votre numéro de client ?**) et annoncez **Un instant, je vérifie votre dossier**.',
        ),
        {
          table: {
            head: [b('Stage', 'Étape'), b('Natural French', 'Formule naturelle'), b('English', 'Équivalent')],
            rows: [
              [b('Greeting', 'Accueil'), 'Bonjour, en quoi puis-je vous aider ?', b('Hello, how may I help you?', 'Demander le besoin')],
              [b('ID check', 'Vérification'), 'Pourriez-vous me confirmer votre nom ?', b('Could you confirm your name?', 'Confirmer l’identité')],
              [b('Waiting', 'Attente'), 'Merci de patienter un court instant.', b('Thank you for waiting a moment.', 'Faire patienter poliment')],
              [b('Closing', 'Réponse'), 'Avec grand plaisir !', b('With pleasure!', 'Réponse chaleureuse')],
            ],
          },
          ex: [
            ['Bonjour Madame, bienvenue chez nous ! Avez-vous déjà un dossier ouvert ?', 'Hello Madam, welcome! Do you already have a file open?'],
            ['Merci pour ces précisions, je consulte votre compte tout de suite.', 'Thank you for those details, I am checking your account right away.'],
          ],
        },
      ),
      tip(
        b('Say « avec plaisir » instead of « pas de problème »', 'Préférez « avec plaisir » à « pas de problème »'),
        b(
          'When a client says *« Merci beaucoup »*, reply **« Je vous en prie, avec plaisir ! »** Saying *« Pas de problème »* implies there could have been a problem, whereas **« Avec plaisir »** sounds welcoming and attentive.',
          'Quand un client vous remercie, répondez **« Je vous en prie, avec plaisir ! »** L’expression *« Pas de problème »* est plus familière et négative, alors qu’**« Avec plaisir »** paraît attentive et professionnelle.',
        ),
      ),
      flash(
        b('Welcoming & checking', 'Accueil et dossier'),
        [
          ['En quoi puis-je vous aider ?', b('How may I help you?', 'ouvrir la prise en charge')],
          ['vérifier un dossier', b('to check a file', 'consulter les informations client')],
          ['confirmer vos coordonnées', b('to confirm your contact details', 'vérifier adresse, téléphone, courriel')],
          ['patienter un instant', b('to wait a moment', 'attendre brièvement')],
          ['avec plaisir', b('my pleasure / gladly', 'réponse courtoise à un merci')],
        ],
      ),
      mc(
        P.best,
        [
          'Je vérifie votre dossier tout de suite, merci de patienter un court instant.',
          'Attendez là sans bouger.',
          'Je ne sais pas où est votre papier.',
          'Donnez-moi tout et taisez-vous.',
        ],
        {
          fr: 'Vous ouvrez le dossier d’un client à l’écran :',
          explain: b('Keep the tone calm and polite with merci de patienter.', 'On annonce l’action puis on remercie le client de patienter.'),
        },
      ),
      gap(
        P.complete,
        'Bonjour Madame, en ___ puis-je vous aider ? Avez-vous votre ___ de client ?',
        [['quoi'], ['numéro']],
        {
          choices: [
            ['quoi', 'qui', 'où'],
            ['numéro', 'nom', 'dossier'],
          ],
          explain: b('En quoi puis-je vous aider ? is the standard polite greeting; numéro de client checks the ID.', 'En quoi puis-je vous aider ? et numéro de client sont les formules attendues.'),
        },
      ),
      pairs(
        P.match,
        [
          ['vérifier un dossier', b('to check a file', 'consulter la fiche')],
          ['confirmer ses coordonnées', b('to confirm contact details', 'valider adresse et téléphone')],
          ['patienter un instant', b('to wait a moment', 'attendre quelques secondes')],
          ['avec plaisir', b('with pleasure', 'avec joie')],
          ['être à votre écoute', b('to be here to listen / help', 'rester attentif au client')],
        ],
      ),
      ord(
        P.order,
        'Pourriez-vous me confirmer votre adresse courriel ?',
        {
          tr: 'Could you confirm your email address for me?',
          extra: ['tu', 'donner'],
          explain: b('Pourriez-vous + infinitive makes any check sound courteous.', 'Pourriez-vous adoucit toujours une demande de vérification.'),
        },
      ),
      dlg(
        b('First onboarding call', 'Premier appel d’accueil'),
        b('Nadia calls to activate her new company service account.', 'Nadia appelle pour activer son nouveau compte professionnel.'),
        [['Conseiller', 'm'], ['Nadia', 'f2']],
        [
          [0, 'Bonjour et bienvenue chez Horizon ! En quoi puis-je vous aider aujourd’hui ?', 'Hello and welcome to Horizon! How can I help you today?'],
          [1, 'Bonjour ! Je viens de m’inscrire en ligne et je souhaite vérifier mon dossier.', 'Hello! I just signed up online and I would like to check my file.'],
          [0, {
            options: [
              'Avec plaisir ! Pourriez-vous me confirmer votre nom complet et votre numéro de client ?',
              'Oui, dis-moi ton nom vite.',
              'Pourquoi vous avez appelé ici ?',
            ],
            explain: b('Greet warmly with Avec plaisir and ask politely using Pourriez-vous.', 'Répondez chaleureusement avec Avec plaisir et vouvoyez la cliente.'),
          }],
          [1, 'Bien sûr : Nadia Mansour, numéro 4082.', 'Of course: Nadia Mansour, number 4082.'],
          [0, {
            options: [
              'Merci beaucoup, Madame Mansour. Je vérifie votre dossier, merci de patienter un instant.',
              'Attendez dix heures, c’est fermé.',
              'C’est pas bon, au revoir.',
            ],
            explain: b('Acknowledge the details and ask the client to hold briefly.', 'Remerciez avec le nom de famille puis demandez de patienter un instant.'),
          }],
        ],
      ),
      conj(
        'vérifier',
        b('present tense', 'présent'),
        [
          ['je', 'vérifie'],
          ['tu', 'vérifies'],
          ['il / elle', 'vérifie'],
          ['nous', 'vérifions'],
          ['vous', 'vérifiez'],
          ['ils / elles', 'vérifient'],
        ],
        {
          given: [0, 4],
          explain: b('Note -i- + -ons in nous vérifions and -iez in vous vérifiez.', 'Attention au -i- suivi de -ons/-iez dans vérifions et vérifiez.'),
        },
      ),
    ],
    [
      b('Open client care with « Bonjour, en quoi puis-je vous aider ? » and keep « vous ».', 'Ouvrez par « Bonjour, en quoi puis-je vous aider ? » en gardant le vouvoiement.'),
      b('Soften checks with « Pourriez-vous me confirmer… ? »', 'Adoucissez vos demandes avec « Pourriez-vous me confirmer… ? »'),
      b('Respond to thanks with « Avec plaisir » rather than « Pas de problème ».', 'Répondez « Avec plaisir » plutôt que « Pas de problème ».'),
    ],
    [
      ['un dossier', b('a client file / record', 'fiche client')],
      ['les coordonnées', b('contact details', 'adresse, téléphone, courriel')],
      ['patienter', b('to wait patiently', 'attendre calmement')],
      ['avec plaisir', b('with pleasure', 'formule de politesse')],
      ['confirmer', b('to confirm', 'valider une information')],
    ],
  ),

  lesson(
    C,
    2,
    ['client-explaining-next-steps', 'expliquer-les-prochaines-etapes'],
    b('Explaining the process & next steps', 'Expliquer la démarche et les prochaines étapes'),
    b('Guide new clients clearly through onboarding steps, documents, and activation timelines.', 'Guider les nouveaux clients étape par étape avec des délais clairs.'),
    [
      b('Structure instructions using clear time connectors', 'Ordonner vos explications avec des connecteurs simples'),
      b('Name common onboarding items such as forms, IDs, and links', 'Nommer formulaires, justificatifs et liens d’activation'),
      b('Give realistic timeframes without ambiguity', 'Donner des délais précis sans ambiguïté'),
    ],
    13,
    [
      card(
        b('Step-by-step client guidance', 'Guider étape par étape'),
        b(
          'Clients feel confident when steps are numbered or sequenced clearly: **Tout d’abord**, vous recevez un courriel. **Ensuite**, vous signez le contrat en ligne. **Enfin**, votre espace est activé **sous 48 heures**.',
          'Un client rassuré comprend exactement l’ordre des actions : **Tout d’abord**, vous recevez un courriel. **Ensuite**, vous signez le contrat en ligne. **Enfin**, votre espace est activé **sous 48 heures**.',
        ),
        {
          ex: [
            ['Tout d’abord, cliquez sur le lien pour créer votre mot de passe.', 'First of all, click the link to create your password.'],
            ['Nous avons simplement besoin d’un justificatif de domicile.', 'We simply need a proof of address.'],
            ['Votre conseiller dédié vous contactera dès demain matin.', 'Your dedicated advisor will contact you first thing tomorrow morning.'],
          ],
        },
      ),
      culture(
        b('Clarity builds trust in francophone care', 'La clarté crée la confiance'),
        b(
          'In French business care, vague promises like *« Bientôt »* create frustration. Always pair the next action with a concrete window—such as **sous 24 heures ouvrées** (within 24 business hours) or **d’ici vendredi**—and name the person in charge (**votre interlocuteur dédié**).',
          'En relation client francophone, un vague *« Bientôt »* inquiète. Associez toujours l’action suivante à un délai précis — **sous 24 heures ouvrées**, **d’ici vendredi** — et précisez qui suit le dossier (**votre interlocuteur dédié**).',
        ),
      ),
      flash(
        b('Onboarding terms', 'Vocabulaire d’intégration'),
        [
          ['les prochaines étapes', b('the next steps', 'actions à suivre ensuite')],
          ['activer votre espace', b('to activate your client portal', 'ouvrir l’accès en ligne')],
          ['sous 48 heures', b('within 48 hours', 'délai maximal de deux jours')],
          ['un justificatif', b('a supporting document', 'pièce demandée pour valider')],
          ['un interlocuteur dédié', b('a dedicated point of contact', 'personne qui suit le dossier')],
        ],
      ),
      doc(
        {
          look: 'email',
          title: b('Bienvenue chez Atelier Nord — Vos 3 étapes', 'Bienvenue chez Atelier Nord — Vos 3 étapes'),
          text: 'Bonjour Monsieur,\n\nMerci pour votre inscription ! Voici les prochaines étapes :\n1. Activez votre compte via le lien ci-dessous avant vendredi.\n2. Déposez votre justificatif d’identité dans votre espace client.\n3. Votre conseillère dédiée, Julie Moreau, vous appellera lundi pour le lancement.\n\nBien cordialement,\nL’équipe Accueil',
        },
        b('What must the client upload in their portal?', 'Que doit déposer le client dans son espace ?'),
        [
          b('An identity document', 'Un justificatif d’identité'),
          b('A paper cheque', 'Un chèque papier'),
          b('A train ticket', 'Un billet de train'),
          b('A medical prescription', 'Une ordonnance médicale'),
        ],
        {
          explain: b('Step 2 asks the client to upload a justificatif d’identité.', 'L’étape 2 demande de déposer un justificatif d’identité.'),
        },
      ),
      mc(
        P.best,
        [
          'Tout d’abord, vous allez recevoir un lien d’activation par courriel.',
          'Premièrement jamais le lien n’arrive.',
          'Vous cliquez sans ordinateur.',
          'Faites tout ensemble maintenant sans lire.',
        ],
        {
          fr: 'Vous expliquez la toute première étape à un nouveau client :',
          explain: b('Tout d’abord introduces step one clearly and naturally.', 'Tout d’abord introduit la première étape de façon claire.'),
        },
      ),
      sort(
        b('Sort into Order connectors or Documents & timelines.', 'Classez : connecteurs d’ordre ou documents et délais.'),
        [b('Order connectors', 'Connecteurs d’ordre'), b('Documents & timelines', 'Documents et délais')],
        [
          ['Tout d’abord', 0],
          ['un justificatif', 1],
          ['Ensuite', 0],
          ['sous 48 heures', 1],
          ['Pour finir', 0],
          ['un contrat signé', 1],
        ],
      ),
      gap(
        P.complete,
        'Tout ___, complétez le formulaire en ligne. ___, vous recevrez votre accès sous 24 heures.',
        [['d’abord'], ['Ensuite']],
        {
          choices: [
            ['d’abord', 'après', 'enfin'],
            ['Ensuite', 'Hier', 'Jamais'],
          ],
          explain: b('Sequence steps cleanly with Tout d’abord… Ensuite…', 'Enchaînez les étapes avec Tout d’abord… Ensuite…'),
        },
      ),
      ord(
        P.order,
        'Votre compte sera activé dans un délai de quarante-huit heures.',
        {
          tr: 'Your account will be activated within forty-eight hours.',
          extra: ['depuis', 'fermé'],
          explain: b('dans un délai de + duration gives a clear professional timeframe.', 'dans un délai de précise clairement le temps d’attente.'),
        },
      ),
    ],
    [
      b('Sequence instructions with « Tout d’abord », « Ensuite », and « Enfin ».', 'Structurez vos explications avec « Tout d’abord », « Ensuite » et « Enfin ».'),
      b('Give exact windows: « sous 24 heures ouvrées », « dans un délai de… ».', 'Annoncez des délais précis plutôt qu’un mot vague.'),
      b('Name the client’s main contact: « votre interlocuteur / conseillère dédié(e) ».', 'Précisez toujours qui suit le dossier.'),
    ],
    [
      ['tout d’abord', b('first of all', 'en premier lieu')],
      ['un justificatif', b('a supporting document', 'preuve écrite')],
      ['un délai', b('a timeframe / deadline', 'durée prévue')],
      ['activer un espace', b('to activate an account', 'ouvrir l’accès')],
      ['ouvré', b('business / working (day)', 'jour travaillé')],
    ],
  ),

  lesson(
    C,
    3,
    ['client-reassuring-followup', 'rassurer-et-assurer-le-suivi'],
    b('Reassuring clients & clean follow-up', 'Rassurer et assurer le suivi'),
    b('Handle minor hiccups calmly, promise clear follow-ups, and close interactions smoothly.', 'Gérer les petits blocages avec calme, promettre un suivi fiable et fidéliser le client.'),
    [
      b('Acknowledge client concern without defensiveness', 'Reconnaître l’inquiétude d’un client sans se braquer'),
      b('Promise a follow-up action using natural phrasing', 'Annoncer un suivi concret avec des formules naturelles'),
      b('Leave the door open warmly after solving an issue', 'Clore l’échange avec chaleur et disponibilité'),
    ],
    13,
    [
      card(
        b('Calm ownership & follow-up', 'Rassurer et prendre le relais'),
        b(
          'When a client runs into a delay or glitch, validate their frustration first: **Je comprends tout à fait votre impatience.** Then take ownership: **Je prends le relais, je transmets votre demande dès maintenant et je reviens vers vous avant 17 heures.**',
          'En cas de retard ou de blocage, montrez d’abord votre écoute : **Je comprends tout à fait votre impatience.** Puis prenez les choses en main : **Je prends le relais, je transmets votre demande dès maintenant et je reviens vers vous avant 17 heures.**',
        ),
        {
          ex: [
            ['Je vous remercie pour votre patience pendant la vérification.', 'Thank you for your patience during the check.'],
            ['Le souci technique est résolu ; tout fonctionne maintenant.', 'The technical issue is resolved; everything works now.'],
            ['Je reste à votre entière disposition si vous avez d’autres questions.', 'I remain completely at your disposal if you have further questions.'],
          ],
        },
      ),
      trap(
        b('Never shift blame onto colleagues or the client', 'Ne renvoyez jamais la faute'),
        b(
          'Avoid defensive lines like *« Ce n’est pas mon service »* or *« Vous avez mal cliqué »*. Even when another team fixes the issue, say **« Je fais le lien avec l’équipe technique et je suis votre dossier jusqu’au bout. »**',
          'Évitez les phrases défensives comme *« Ce n’est pas mon service »* ou *« Vous avez mal cliqué »*. Dites plutôt : **« Je fais le lien avec l’équipe technique et je suis votre dossier jusqu’au bout. »**',
        ),
      ),
      flash(
        b('Follow-up essentials', 'Suivi client'),
        [
          ['revenir vers vous', b('to get back to you', 'recontacter le client')],
          ['prendre le relais', b('to take over / step in', 'prendre le dossier en charge')],
          ['un souci technique', b('a technical issue', 'problème informatique léger')],
          ['merci pour votre patience', b('thank you for your patience', 'remercier pendant l’attente')],
          ['rester à votre disposition', b('to remain at your disposal', 'rester disponible pour aider')],
        ],
      ),
      mc(
        P.best,
        [
          'Je comprends votre inquiétude ; je transmets votre demande à l’équipe et je reviens vers vous avant 16 heures.',
          'Ce n’est pas moi, appelez quelqu’un d’autre.',
          'Vous devez attendre sans rien dire.',
          'C’est impossible de régler cela cette année.',
        ],
        {
          fr: 'Un client s’inquiète car son accès n’est toujours pas actif :',
          explain: b('Combine empathy, immediate action, and a concrete callback time.', 'Associez écoute, action immédiate et heure précise de retour.'),
        },
      ),
      pairs(
        P.match,
        [
          ['revenir vers vous', b('to get back to you', 'vous recontacter')],
          ['prendre le relais', b('to take over the case', 'gérer la suite')],
          ['résoudre un souci', b('to resolve an issue', 'trouver la solution')],
          ['rester à disposition', b('to stay available', 'être prêt à aider')],
          ['suivre un dossier', b('to follow a case through', 'veiller jusqu’à la fin')],
        ],
      ),
      gap(
        P.complete,
        'Je ___ votre demande immédiatement et je ___ vers vous cet après-midi.',
        [['transmets'], ['reviens']],
        {
          choices: [
            ['transmets', 'perds', 'coupe'],
            ['reviens', 'pars', 'dors'],
          ],
          explain: b('Transmettre une demande and revenir vers vous are core service verbs.', 'On transmet une demande puis on revient vers le client.'),
        },
      ),
      ord(
        P.order,
        'Je reste à votre entière disposition pour toute question.',
        {
          tr: 'I remain entirely at your disposal for any question.',
          extra: ['sans', 'problème'],
          explain: b('Standard warm closing formula in French customer care.', 'Formule chaleureuse et soignée pour clore un message client.'),
        },
      ),
      dlg(
        b('Solving an activation delay', 'Régler un retard d’activation'),
        b('Client Henri Lefèvre calls because his welcome link expired.', 'Le client Henri Lefèvre appelle car son lien d’activation a expiré.'),
        [['Conseillère', 'f'], ['M. Lefèvre', 'm2']],
        [
          [0, 'Bonjour Monsieur Lefèvre, je vois que votre lien a expiré hier. Je comprends que ce soit agaçant.', 'Hello Mr. Lefèvre, I see your link expired yesterday. I understand that is frustrating.'],
          [1, 'Oui, j’en ai vraiment besoin pour mon équipe demain matin.', 'Yes, I really need it for my team tomorrow morning.'],
          [0, {
            options: [
              'Soyez rassuré, je vous envoie un nouveau lien tout de suite et je reste en ligne jusqu’à ce que cela fonctionne.',
              'C’est de votre faute, il fallait cliquer hier.',
              'Je ne peux rien faire avant le mois prochain.',
            ],
            explain: b('Reassure immediately, send a fresh link, and stay present until it works.', 'Rassurez le client, agissez tout de suite et accompagnez-le jusqu’au bout.'),
          }],
          [1, 'Ah parfait, je viens de recevoir le courriel et ça marche ! Merci beaucoup.', 'Oh perfect, I just got the email and it works! Thank you very much.'],
          [0, {
            options: [
              'Avec plaisir, Monsieur Lefèvre ! Je reste à votre disposition pour la suite. Excellente journée !',
              'D’accord, raccrochez vite.',
              'Pas de problème, salut.',
            ],
            explain: b('Close warmly with Avec plaisir, stay available, and wish a good day.', 'Terminez par Avec plaisir, disponibilité et Excellente journée !'),
          }],
        ],
      ),
      write(
        b('Write a follow-up message to a client', 'Écrivez un message de suivi client'),
        b('Write a brief, warm follow-up message (25–55 words) thanking a client for their patience, confirming that their account issue is solved, and offering help if needed.', 'Écrivez un court message de suivi (25–55 mots) pour remercier un client de sa patience, confirmer que son problème d’accès est résolu et rester à sa disposition.'),
        25,
        55,
        [
          b('Thank the client for their patience', 'Remercier le client pour sa patience'),
          b('Confirm the account or access is active', 'Confirmer que l’accès ou le compte est résolu'),
          b('Close warmly with availability', 'Conclure avec une formule de disponibilité'),
        ],
        'Bonjour Madame Martin, je vous remercie pour votre patience. Comme convenu, je viens de réactiver votre espace client : tout est désormais en ordre. Je reste à votre entière disposition si vous avez la moindre question. Belle journée à vous !',
        { phrases: ['Je vous remercie pour votre patience.', 'tout est désormais en ordre', 'Je reste à votre entière disposition'] },
      ),
    ],
    [
      b('Acknowledge frustration calmly first, then take ownership with « Je prends le relais ».', 'Écoutez d’abord l’inquiétude puis prenez le dossier en main.'),
      b('Always state when you will follow up: « Je reviens vers vous avant 17 h. »', 'Précisez toujours quand vous recontactez le client.'),
      b('Close with warmth: « Avec plaisir, je reste à votre entière disposition. »', 'Concluez chaleureusement en montrant votre disponibilité.'),
    ],
    [
      ['revenir vers vous', b('to get back to you', 'recontacter')],
      ['prendre le relais', b('to step in / take over', 'prendre la suite')],
      ['un souci technique', b('a technical glitch', 'panne ou blocage')],
      ['être en ordre', b('to be sorted out / in order', 'être réglé')],
      ['à votre disposition', b('at your disposal', 'prêt à aider')],
    ],
  ),
];

export default lessons;
