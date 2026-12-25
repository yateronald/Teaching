import type { CourseAbout } from '../../types';
import { b, card, dict, dlg, doc, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Residence permit, health insurance, housing aid: in France, most procedures now start on a website. The sentences are short, but the words are hard: « pièce manquante », « session expirée », « en cours d’instruction ». This course teaches you to read the pages of the ANEF, ameli and the Caf, to send the right document, to understand an error message, then to write and call when nothing moves. It is a language course, not legal advice. The procedures were checked in December 2026 on service-public.gouv.fr and caf.fr: check them again before you apply.',
    'Titre de séjour, assurance maladie, aide au logement : en France, la plupart des démarches commencent aujourd’hui sur un site internet. Les phrases sont courtes, mais les mots sont difficiles : « pièce manquante », « session expirée », « en cours d’instruction ». Ce cours vous apprend à lire les pages de l’ANEF, d’ameli et de la Caf, à envoyer le bon document, à comprendre un message d’erreur, puis à écrire et à téléphoner quand rien n’avance. C’est un cours de langue, pas un conseil juridique. Les démarches ont été vérifiées en décembre 2026 sur service-public.gouv.fr et caf.fr : vérifiez-les de nouveau avant de faire votre demande.',
  ),
  outcomes: [
    b('Create an account and fill in an online form', 'Créer un compte et remplir un formulaire en ligne'),
    b('Send the right document in the right format', 'Envoyer le bon document au bon format'),
    b('Understand error messages and the status of a request', 'Comprendre les messages d’erreur et l’état d’une demande'),
    b('Explain a problem in a message and on the phone', 'Expliquer un problème dans un message et au téléphone'),
  ],
};

const C = 'online-procedures';
export default [
  lesson(C, 1, ['create-an-account-and-fill-in-a-form', 'creer-un-compte-et-remplir-un-formulaire'],
    b('The account and the form', 'Le compte et le formulaire'),
    b('Find the right site, create your account and understand each button.', 'Trouver le bon site, créer son compte et comprendre chaque bouton.'),
    [b('Choose the right site', 'Choisir le bon site'), b('Understand the buttons', 'Comprendre les boutons'), b('Create and activate an account', 'Créer et activer un compte')],
    13,
    [
      card(b('Three sites, three services', 'Trois sites, trois services'), b('You need an account for each site. The **FranceConnect** button lets you log in to several public sites with an account that you already have, for example the tax account.', 'Il faut un compte pour chaque site. Le bouton **FranceConnect** permet de se connecter à plusieurs sites publics avec un compte que vous avez déjà, par exemple celui des impôts.'), {
        table: {
          head: [b('Site', 'Site'), b('What for?', 'Pour quoi faire ?')],
          rows: [
            ['l’ANEF', b('residence permit, travel document for a foreign child', 'titre de séjour, document de circulation d’un enfant étranger')],
            ['ameli', b('health insurance: refunds, certificate, carte Vitale', 'assurance maladie : remboursements, attestation, carte Vitale')],
            ['la Caf', b('housing aid, prime d’activité, family benefits', 'aide au logement, prime d’activité, allocations familiales')],
          ],
        },
      }),
      sort(b('Which site do you open?', 'Quel site ouvrez-vous ?'), ['l’ANEF', 'ameli', 'la Caf'], [
        ['renouveler son titre de séjour', 0],
        ['suivre le remboursement d’une consultation', 1],
        ['demander une aide pour payer le loyer', 2],
        ['commander une carte Vitale', 1],
        ['demander la prime d’activité', 2],
        ['demander un document de circulation pour son enfant', 0],
      ]),
      pairs(b('Match each button with what it does.', 'Associez chaque bouton à son action.'), [
        ['Se connecter', b('enter your account', 'entrer dans son compte')],
        ['Enregistrer le brouillon', b('keep the form and finish it later', 'garder le formulaire et le finir plus tard')],
        ['Joindre un fichier', b('add a document', 'ajouter un document')],
        ['Étape suivante', b('go to the next page', 'passer à la page d’après')],
        ['Valider et envoyer', b('send the request for good', 'envoyer la demande définitivement')],
      ]),
      trap(b('Draft or sent?', 'Brouillon ou envoi ?'), b('You fill in everything, click on **Enregistrer** and wait for an answer. It will not come: **Enregistrer** only saves your work. The request leaves when you click on **Valider** or **Envoyer** and a confirmation appears. After that, « Votre demande a bien été enregistrée » means that it has arrived.', 'Vous remplissez tout, vous cliquez sur **Enregistrer** et vous attendez une réponse. Elle ne viendra pas : **Enregistrer** garde seulement votre travail. La demande part quand vous cliquez sur **Valider** ou **Envoyer** et qu’une confirmation s’affiche. Après l’envoi, « Votre demande a bien été enregistrée » veut dire qu’elle est arrivée.'), {
        ex: [['Votre brouillon est enregistré, mais votre demande n’est pas encore envoyée.', 'Your draft is saved, but your request has not been sent yet.']],
      }),
      mc(P.choose, ['Benali', 'Morel', 'Benali-Morel', 'Fatima'], {
        fr: 'Fatima Benali s’est mariée avec Hugo Morel. Elle utilise maintenant le nom Morel. Que doit-elle écrire dans la case « nom de naissance » ?',
        explain: b('« Nom de naissance » = the name on your birth certificate. The married name goes in « nom d’usage ».', '« Nom de naissance » = le nom de l’acte de naissance. Le nom du mari ou de la femme va dans « nom d’usage ».'),
      }),
      hear('Pour créer votre compte, gardez votre numéro de sécurité sociale et votre téléphone près de vous. Entrez d’abord votre nom de naissance, puis votre adresse électronique. Vous recevrez un code par SMS. Tapez-le tout de suite, parce qu’il n’est valable que dix minutes.', b('Why must you be quick?', 'Pourquoi faut-il être rapide ?'), [
        b('The code stops working after ten minutes', 'Le code ne marche plus après dix minutes'),
        b('The site closes in ten minutes', 'Le site ferme dans dix minutes'),
        b('The code arrives after ten minutes', 'Le code arrive au bout de dix minutes'),
        b('The form has ten pages to fill in', 'Le formulaire a dix pages à remplir'),
      ], { voice: 'f2', explain: b('« Il n’est valable que dix minutes » = only ten minutes.', '« Il n’est valable que dix minutes » = seulement dix minutes.') }),
      gap(P.completeText, 'J’entre mon ___ et mon mot de passe. Si je l’ai oublié, je ___ sur « Mot de passe oublié » et je reçois un ___ pour en choisir un nouveau.', ['identifiant', 'clique', 'lien'], {
        choices: [['identifiant', 'brouillon', 'fichier'], ['clique', 'appelle', 'réponds'], ['lien', 'compte', 'champ']],
        tr: 'I enter my username and my password. If I have forgotten it, I click on “Forgotten password” and I receive a link to choose a new one.',
      }),
      doc({ look: 'notice', title: b('On the screen', 'À l’écran'), text: 'Votre compte est créé, mais il n’est pas encore actif.\n\nNous venons de vous envoyer un courriel. Vous avez 24 heures pour cliquer sur le lien qu’il contient. Passé ce délai, vous devrez recommencer.\n\nVous ne voyez rien ? Regardez dans vos courriers indésirables.' },
        b('What must you do now?', 'Que devez-vous faire maintenant ?'), [
          b('Open the email and click on the link', 'Ouvrir le courriel et cliquer sur le lien'),
          b('Wait 24 hours, then log in again', 'Attendre 24 heures, puis vous reconnecter'),
          b('Create the account a second time', 'Créer le compte une deuxième fois'),
          b('Reply to the email with your password', 'Répondre au courriel avec votre mot de passe'),
        ], { explain: b('« Passé ce délai » = once the 24 hours are over. Click before then, do not wait 24 hours.', '« Passé ce délai » = quand les 24 heures sont finies. Il faut cliquer avant, pas attendre 24 heures.') }),
      tip(b('Official or private site?', 'Site officiel ou site privé ?'), b('Creating an account on the official sites is **free**. Private sites that look official ask for money to do it for you. Read the address: **.gouv.fr** for the ANEF, **ameli.fr**, **caf.fr**. And no office will ask for your password on the phone.', 'Créer un compte sur les sites officiels est **gratuit**. Des sites privés qui leur ressemblent demandent de l’argent pour le faire à votre place. Lisez l’adresse : **.gouv.fr** pour l’ANEF, **ameli.fr**, **caf.fr**. Et aucun service ne vous demandera votre mot de passe au téléphone.'), {
        ex: [['Est-ce que c’est bien le site officiel ?', 'Is this really the official site?'], ['Je ne donne jamais mon mot de passe au téléphone.', 'I never give my password on the phone.']],
      }),
      say('Je n’arrive pas à me connecter à mon compte. Pouvez-vous m’aider ?', 'I can’t log in to my account. Can you help me?'),
    ],
    [
      b('ANEF = residence permit, ameli = health, Caf = housing and family aid.', 'ANEF = titre de séjour, ameli = santé, Caf = logement et famille.'),
      b('Enregistrer saves your work. Valider or Envoyer sends the request.', 'Enregistrer garde le travail. Valider ou Envoyer fait partir la demande.'),
      b('« Je n’arrive pas à… » explains a problem simply.', '« Je n’arrive pas à… » explique un problème simplement.'),
    ],
    [['un identifiant', b('a username, a login', 'nom ou numéro pour entrer dans un compte')], ['un brouillon', b('a draft', 'texte qui n’est pas fini')], ['une case', b('a box in a form', 'petit espace à remplir')], ['valable', b('valid', 'que l’on peut encore utiliser')], ['les courriers indésirables', b('the spam folder', 'dossier des messages suspects')]],
  ),

  lesson(C, 2, ['send-documents-and-read-error-messages', 'envoyer-des-documents-et-lire-les-erreurs'],
    b('Documents and error messages', 'Les documents et les messages d’erreur'),
    b('Send a document that will be accepted, and understand what the site answers.', 'Envoyer un document qui sera accepté et comprendre ce que le site répond.'),
    [b('Check a document before sending it', 'Vérifier un document avant l’envoi'), b('React to an error message', 'Réagir à un message d’erreur'), b('Follow the status of a request', 'Suivre l’état d’une demande')],
    13,
    [
      card(b('A good document', 'Un bon document'), b('A request is often delayed by a single bad photo. Four words come back again and again: **lisible** (you can read it), **complet** (all the pages), **recto verso** (both sides), **en cours de validité** (not expired).', 'Une seule mauvaise photo suffit souvent à retarder une demande. Quatre mots reviennent toujours : **lisible** (on peut le lire), **complet** (toutes les pages), **recto verso** (les deux côtés), **en cours de validité** (pas périmé).'), {
        ex: [
          ['Envoyez votre carte d’identité recto verso.', 'Send both sides of your identity card.'],
          ['La photo est floue, on ne peut pas lire la date.', 'The photo is blurred, the date cannot be read.'],
          ['Mon passeport est périmé depuis le mois dernier.', 'My passport expired last month.'],
        ],
      }),
      doc({ look: 'notice', title: b('Documents to attach', 'Pièces à joindre'), text: 'Passeport | en cours de validité\nJustificatif de domicile | daté de moins de 6 mois\nAttestation de l’employeur | datée de moins de 3 mois\n\nFormats acceptés : PDF ou JPG\nTaille maximale : 5 Mo par fichier\n\nLes documents doivent être lisibles et en couleur.' },
        b('It is 10 December. Nadia has a passport valid until 2029, an electricity bill from May and a certificate from her employer from November. What must she replace?', 'Nous sommes le 10 décembre. Nadia a un passeport valable jusqu’en 2029, une facture d’électricité de mai et une attestation de son employeur de novembre. Que doit-elle remplacer ?'), [
          b('The electricity bill', 'La facture d’électricité'),
          b('The employer’s certificate', 'L’attestation de l’employeur'),
          b('The passport', 'Le passeport'),
          b('Nothing, everything is right', 'Rien, tout est correct'),
        ], { explain: b('May to December is more than six months. A November or December bill would be accepted.', 'De mai à décembre, il y a plus de six mois. Une facture de novembre ou de décembre serait acceptée.') }),
      card(b('How websites speak', 'La langue des sites'), b('Websites rarely say « nous » or « on ». They use formal words and the passive: « a été reçu », « n’a pas été accepté ». Translate them into everyday French.', 'Les sites disent rarement « nous » ou « on ». Ils utilisent des mots formels et le passif : « a été reçu », « n’a pas été accepté ». Traduisez-les en français de tous les jours.'), {
        table: {
          head: [b('On the site', 'Sur le site'), b('In everyday French', 'En français courant')],
          rows: [
            ['Veuillez joindre une pièce.', 'Ajoutez un document, s’il vous plaît.'],
            ['Merci de réessayer ultérieurement.', 'Réessayez plus tard.'],
            ['Votre demande a été prise en compte.', 'On a bien reçu votre demande.'],
            ['Cette rubrique est incomplète.', 'Il manque quelque chose dans cette partie.'],
          ],
        },
      }),
      pairs(b('Match each message with the right reaction.', 'Associez chaque message à la bonne réaction.'), [
        ['Ce champ est obligatoire.', b('fill in the empty box', 'remplir la case vide')],
        ['Le fichier est trop volumineux.', b('make the document smaller', 'réduire la taille du document')],
        ['Votre session a expiré.', b('log in again', 'se connecter de nouveau')],
        ['Ce format n’est pas accepté.', b('save the document as a PDF', 'enregistrer le document en PDF')],
        ['Le service est momentanément indisponible.', b('come back later', 'revenir plus tard')],
      ]),
      gap(P.completeText, 'Votre demande a été ___ le 3 décembre. Le passeport a été ___, mais les deux factures ont été ___ : elles sont illisibles.', ['envoyée', 'accepté', 'refusées'], {
        choices: [['envoyée', 'envoyé', 'envoyer'], ['accepté', 'acceptée', 'accepter'], ['refusées', 'refusés', 'refuser']],
        tr: 'Your request was sent on 3 December. The passport was accepted, but the two bills were refused: they cannot be read.',
        explain: b('In the passive, the participle agrees with the subject: la demande… envoyée, les factures… refusées.', 'Au passif, le participe s’accorde avec le sujet : la demande… envoyée, les factures… refusées.'),
      }),
      hear('Je regarde votre dossier. Le passeport, c’est bon. En revanche, la facture que vous avez envoyée est floue : on ne voit pas la date. Reprenez la photo près d’une fenêtre et envoyez-la de nouveau. Surtout, ne refaites pas toute la demande, sinon vous aurez deux dossiers.', b('What must the person do?', 'Que doit faire cette personne ?'), [
        b('Send one document again', 'Renvoyer un seul document'),
        b('Make a completely new request', 'Refaire une demande complète'),
        b('Send the passport again', 'Renvoyer le passeport'),
        b('Choose between two files', 'Choisir entre deux dossiers'),
      ], { voice: 'm', explain: b('« En revanche » announces the problem: only the bill has to be sent again.', '« En revanche » annonce le problème : seule la facture est à renvoyer.') }),
      card(b('Where is my request?', 'Où en est ma demande ?'), b('On the ANEF site, two documents look alike. **The attestation de dépôt en ligne**, sometimes called « confirmation de dépôt », only proves that you have sent your request: it is not a residence document. **The attestation de prolongation d’instruction** is one, for a limited time. You receive it if your file is complete and was sent on time. It is valid for three months at most and is renewed until the decision. It does not always allow you to work. Checked in December 2026 on service-public.gouv.fr.', 'Sur le site de l’ANEF, deux documents se ressemblent. **L’attestation de dépôt en ligne**, parfois appelée « confirmation de dépôt », prouve seulement que vous avez envoyé votre demande : ce n’est pas un document de séjour. **L’attestation de prolongation d’instruction** en est un, provisoire. Vous la recevez si votre dossier est complet et envoyé à temps. Elle est valable trois mois au maximum et elle est renouvelée jusqu’à la décision. Elle ne permet pas toujours de travailler. Vérifié en décembre 2026 sur service-public.gouv.fr.'), {
        table: {
          head: [b('Status', 'État'), b('Meaning', 'Sens')],
          rows: [
            ['demande déposée', b('sent, nobody has opened it yet', 'envoyée, personne ne l’a encore ouverte')],
            ['en cours d’instruction', b('someone is examining it', 'quelqu’un l’étudie')],
            ['complément demandé', b('you must add or replace a document', 'vous devez ajouter ou remplacer un document')],
            ['décision favorable', b('the answer is yes', 'la réponse est oui')],
          ],
        },
      }),
      mc(P.choose, ['L’attestation de prolongation d’instruction', 'L’attestation de dépôt de sa demande', 'La photo de son ancien titre de séjour', 'Le courriel avec son code de connexion'], {
        fr: 'La préfecture étudie la demande de Diego. Il doit prouver que son séjour est régulier pendant ce temps. Quel document montre-t-il ?',
        explain: b('The « attestation de dépôt » only proves that the request has been sent. The « attestation de prolongation » proves the right to stay during the examination.', 'L’attestation de dépôt prouve seulement l’envoi de la demande. L’attestation de prolongation prouve le droit au séjour pendant l’étude du dossier.'),
      }),
      doc({ look: 'email', title: b('A message in your account', 'Un message dans votre espace'), text: 'Objet : complément demandé\n\nMadame,\n\nVotre justificatif de domicile ne peut pas être accepté, car la facture n’est pas à votre nom. Si vous êtes hébergée par un proche, joignez une attestation signée par cette personne, sa pièce d’identité et une facture à son nom.\n\nVous avez jusqu’au 20 janvier. Sans réponse de votre part, votre demande sera clôturée.' },
        b('Why was the document refused?', 'Pourquoi le document est-il refusé ?'), [
          b('It carries another person’s name', 'Il porte le nom d’une autre personne'),
          b('It arrived after 20 January', 'Il est arrivé après le 20 janvier'),
          b('It has not been signed', 'Il n’a pas été signé'),
          b('It is more than six months old', 'Il date de plus de six mois'),
        ], { explain: b('« Être hébergé par un proche » = to live at a relative’s or friend’s home. The bills are then in that person’s name.', '« Être hébergé par un proche » = vivre chez quelqu’un de sa famille ou un ami. Les factures sont alors au nom de cette personne.') }),
      ord(P.order, 'Le fichier était trop lourd, alors je l’ai envoyé en deux parties.', { tr: 'The file was too big, so I sent it in two parts.' }),
      dict('Votre demande est en cours de traitement.', { voice: 'm2', hint: b('Seven words. Somebody is working on it.', 'Sept mots. Quelqu’un s’en occupe.') }),
    ],
    [
      b('Before sending: lisible, complet, recto verso, en cours de validité.', 'Avant l’envoi : lisible, complet, recto verso, en cours de validité.'),
      b('Replace only the refused document, do not start again.', 'Remplacez seulement le document refusé, ne recommencez pas tout.'),
      b('A request can be « déposée » and still wait for weeks.', 'Une demande peut être « déposée » et attendre encore des semaines.'),
    ],
    [['illisible', b('that cannot be read', 'que l’on ne peut pas lire')], ['flou', b('blurred', 'pas net')], ['volumineux', b('large (a file)', 'qui prend beaucoup de place')], ['ultérieurement', b('later', 'plus tard')], ['clôturer', b('to close (a request)', 'fermer un dossier')]],
  ),

  lesson(C, 3, ['write-and-call-when-it-is-stuck', 'ecrire-et-appeler-quand-ca-bloque'],
    b('When it is stuck: write, then call', 'Quand ça bloque : écrire, puis appeler'),
    b('Explain the problem precisely, in a message and on the phone.', 'Expliquer le problème avec précision, dans un message et au téléphone.'),
    [b('Write a clear message', 'Écrire un message clair'), b('Describe what you see on the screen', 'Décrire ce qui s’affiche à l’écran'), b('End a call with a date', 'Finir un appel avec une date')],
    13,
    [
      card(b('A message in four parts', 'Un message en quatre parties'), b('The person who reads you has little time. Give everything needed to open your file at once.', 'La personne qui vous lit a peu de temps. Donnez tout ce qu’il faut pour ouvrir votre dossier tout de suite.'), {
        points: [
          b('**1. The subject**: a few exact words. « Aide au logement : document refusé deux fois »', '**1. L’objet** : quelques mots précis. « Aide au logement : document refusé deux fois »'),
          b('**2. You**: name, file number.', '**2. Vous** : nom, numéro de dossier.'),
          b('**3. The facts**: what you did, when, what the site answered.', '**3. Les faits** : ce que vous avez fait, quand, ce que le site a répondu.'),
          b('**4. The request**: one clear question.', '**4. La demande** : une question claire.'),
        ],
        ex: [
          ['J’ai envoyé le même document deux fois.', 'I sent the same document twice.'],
          ['Pouvez-vous me dire ce qui manque dans mon dossier ?', 'Can you tell me what is missing from my file?'],
        ],
      }),
      sort(b('Which part of the message is it?', 'Quelle partie du message ?'), [b('you', 'vous'), b('the facts', 'les faits'), b('the request', 'la demande')], [
        ['Mon numéro de dossier est le 4 518 203.', 0],
        ['Depuis le 3 novembre, ma demande est bloquée.', 1],
        ['Pouvez-vous me confirmer que tout est complet ?', 2],
        ['Je m’appelle Ana Costa et je suis locataire à Nantes.', 0],
        ['Le site a affiché une erreur à la dernière étape.', 1],
        ['Merci de me dire quelle pièce je dois renvoyer.', 2],
      ]),
      gap(P.completeText, 'J’ai envoyé mon bail le 2 octobre. ___, le site indique toujours que ce document manque. J’ai recommencé le 15 octobre, ___ j’ai reçu la même réponse. ___ c’est la deuxième fois, je préfère vous écrire.', ['Pourtant', 'mais', 'Comme'], {
        choices: [['Pourtant', 'Donc', 'Grâce à'], ['mais', 'parce que', 'pour que'], ['Comme', 'Malgré', 'Pourquoi']],
        tr: 'I sent my lease on 2 October. And yet the site still says that this document is missing. I tried again on 15 October, but I received the same answer. As it is the second time, I prefer to write to you.',
      }),
      write(b('A message to the Caf (60 to 90 words)', 'Un message à la Caf (60 à 90 mots)'), b('You asked for housing aid on 3 November. You sent your lease twice, but the site still asks for it. Write from your online account.', 'Vous avez demandé une aide au logement le 3 novembre. Vous avez envoyé votre bail deux fois, mais le site le demande encore. Écrivez depuis votre espace en ligne.'), 60, 90, [
        b('A precise subject', 'Un objet précis'),
        b('Your name and file number', 'Votre nom et votre numéro de dossier'),
        b('The dates and what the site says', 'Les dates et ce que dit le site'),
        b('One clear question', 'Une question claire'),
      ], 'Objet : bail envoyé deux fois et toujours demandé\n\nBonjour,\n\nJe m’appelle Ana Costa, dossier numéro 4518203. J’ai demandé une aide au logement le 3 novembre. J’ai envoyé mon bail le jour même, puis une deuxième fois le 20 novembre. Pourtant, mon compte indique toujours que cette pièce est manquante. Le fichier est en PDF et il s’ouvre normalement.\n\nPouvez-vous me dire si vous l’avez bien reçu et ce que je dois faire ?\n\nJe vous remercie de votre aide.\n\nAna Costa', { phrases: ['J’ai demandé… le…', 'Pourtant, mon compte indique toujours que…', 'Pouvez-vous me dire si… ?', 'Je vous remercie de votre aide.'] }),
      hear('Bienvenue. Pour connaître la date de votre prochain paiement, tapez un. Pour signaler un changement, par exemple un déménagement ou une naissance, tapez deux. Pour parler à un conseiller, tapez trois et gardez votre numéro de dossier près de vous.', b('You have moved house. Which key do you press?', 'Vous avez déménagé. Quelle touche choisissez-vous ?'), [
        b('Key 2', 'La touche 2'), b('Key 1', 'La touche 1'), b('Key 3', 'La touche 3'), b('No key, you wait', 'Aucune, vous attendez'),
      ], { voice: 'f2', explain: b('« Signaler un changement » = to tell them that something is new in your life.', '« Signaler un changement » = dire que quelque chose est nouveau dans votre vie.') }),
      card(b('Say what you see', 'Dites ce que vous voyez'), b('« Ça ne marche pas » does not help the adviser. Name **the step**, **the button** and **the message**.', '« Ça ne marche pas » n’aide pas le conseiller. Nommez **l’étape**, **le bouton** et **le message**.'), {
        ex: [
          ['Je suis bloquée à la troisième étape.', 'I am stuck at the third step.'],
          ['Quand je clique sur « Envoyer », rien ne se passe.', 'When I click on “Send”, nothing happens.'],
          ['Un message rouge s’affiche en haut de la page.', 'A red message appears at the top of the page.'],
          ['Je n’ai jamais reçu le code.', 'I never received the code.'],
        ],
      }),
      pairs(b('Match each problem with its meaning.', 'Associez chaque problème à son sens.'), [
        ['La page ne se charge pas.', b('the screen stays white', 'l’écran reste blanc')],
        ['Le bouton reste gris.', b('you cannot click on it', 'on ne peut pas cliquer dessus')],
        ['Le site me déconnecte.', b('you have to enter your password again', 'il faut remettre son mot de passe')],
        ['Mon document a disparu.', b('you can no longer find your file', 'on ne retrouve plus son fichier')],
      ]),
      dlg(b('A call to the health insurance', 'Un appel à l’Assurance maladie'), b('Yusuf wants to save his new bank details.', 'Yusuf veut enregistrer ses nouvelles coordonnées bancaires.'), [['Yusuf', 'm'], ['La conseillère', 'f']], [
        [1, 'Assurance maladie, bonjour. Que puis-je faire pour vous ?', 'Health insurance, hello. What can I do for you?'],
        [0, { options: ['Bonjour. Je n’arrive pas à enregistrer mes coordonnées bancaires sur le site.', 'Bonjour. Votre site ne marche jamais, et cela fait des mois que ça dure !', 'Bonjour. J’ai changé de banque le mois dernier et j’en suis très content.'], explain: b('« Je n’arrive pas à… » + what you want to do.', '« Je n’arrive pas à… » + ce que vous voulez faire.') }],
        [1, 'D’accord. Qu’est-ce qui s’affiche à l’écran ?', 'All right. What appears on the screen?'],
        [0, { options: ['Un message rouge : le format du numéro n’est pas correct.', 'Je ne sais pas, ça ne marche pas, c’est tout.', 'Mon écran est assez petit, mais il fonctionne bien.'] }],
        [1, 'Vous avez peut-être laissé des espaces entre les chiffres.', 'Perhaps you left spaces between the digits.'],
        [0, 'Attendez, j’essaie sans espaces. Oui, cette fois, ça passe !', 'Wait, I’ll try without spaces. Yes, this time it works!'],
        [1, 'Parfait. Vous allez recevoir une confirmation par mail.', 'Perfect. You will receive a confirmation by email.'],
        [0, { options: ['Merci. Et si je ne la reçois pas, est-ce que je dois vous rappeler ?', 'Merci. Et si vous ne la recevez pas, est-ce que je dois rappeler ?', 'Merci. Et mon mot de passe, vous voulez le noter avant de finir ?'], explain: b('A last useful question: what to do if nothing comes.', 'Une dernière question utile : que faire si rien n’arrive.') }],
      ], true),
      mc(P.best, [
        'Dans combien de temps est-ce que j’aurai une réponse ?',
        'Pourquoi est-ce que vous ne travaillez pas plus vite ?',
        'Est-ce que vous pouvez me donner votre numéro personnel ?',
        'Est-ce que je dois refaire la demande tous les jours ?',
      ], { fr: 'Le conseiller dit : « C’est noté, votre dossier va être étudié. » Que demandez-vous avant de raccrocher ?', explain: b('A date lets you know when to call again. Write it down with the day of the call.', 'Une date vous permet de savoir quand rappeler. Notez-la avec le jour de l’appel.') }),
      tip(b('Getting help from a person', 'Se faire aider par quelqu’un'), b('The Caf answers on **32 30**, the health insurance on **36 46**. At a **France services** office, an adviser can help you with your online procedures for the Caf and ameli. For a residence permit, look for the contact centre on the ANEF site, or the digital help point of your prefecture.', 'La Caf répond au **32 30**, l’Assurance maladie au **36 46**. Dans un espace **France services**, un conseiller peut vous aider à faire vos démarches en ligne pour la Caf et ameli. Pour un titre de séjour, cherchez le centre de contact sur le site de l’ANEF, ou le point d’accueil numérique de votre préfecture.'), {
        ex: [['J’ai besoin d’aide pour faire ma démarche en ligne.', 'I need help with my online procedure.']],
      }),
      say('Je suis bloquée à la troisième étape : quand je clique, rien ne se passe.', 'I am stuck at the third step: when I click, nothing happens.', { tip: b('A man writes « bloqué »: the sound is the same.', 'Un homme écrit « bloqué » : le son est le même.') }),
    ],
    [
      b('In a message: the subject, who you are, the facts with their dates, one clear request.', 'Dans un message : l’objet, qui vous êtes, les faits avec leurs dates, une demande claire.'),
      b('On the phone: the step, the button, the message.', 'Au téléphone : l’étape, le bouton, le message.'),
      b('Never hang up without a date.', 'Ne raccrochez jamais sans une date.'),
    ],
    [['être bloqué', b('to be stuck', 'ne plus pouvoir avancer')], ['s’afficher', b('to appear on the screen', 'apparaître à l’écran')], ['signaler', b('to report, to tell an office', 'dire quelque chose à un service')], ['raccrocher', b('to hang up', 'finir un appel')], ['taper', b('to type, to press a key', 'appuyer sur une touche')]],
  ),
];
