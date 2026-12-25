import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'You are coming to study in France, or you have just arrived. Before the first lecture, you must enrol, find a room and perhaps a part-time job, and all of it happens in French. This course teaches you simple, useful French for these three moments: what people say to you, what you answer, what you write. You listen a lot, you speak and you write short messages. The rules mentioned were checked in December 2026 on service-public.gouv.fr and cvec.etudiant.gouv.fr: check them again before you enrol.',
    'Vous venez étudier en France, ou vous venez d’arriver. Avant le premier cours, il faut s’inscrire, trouver une chambre et peut-être un petit travail, et tout cela se passe en français. Ce cours vous apprend un français simple et utile pour ces trois moments : ce que l’on vous dit, ce que vous répondez, ce que vous écrivez. Vous écoutez beaucoup, vous parlez et vous rédigez de courts messages. Les règles citées ont été vérifiées en décembre 2026 sur service-public.gouv.fr et cvec.etudiant.gouv.fr : vérifiez-les de nouveau avant de vous inscrire.',
  ),
  outcomes: [
    b('Enrol at the university office and ask for a document', 'Faire son inscription au service de la scolarité et demander un document'),
    b('Understand a room advert and call the owner', 'Comprendre une annonce de chambre et appeler le propriétaire'),
    b('Talk about your availability and experience for a student job', 'Parler de ses disponibilités et de son expérience pour un job étudiant'),
    b('Write short, polite messages to an office or a manager', 'Écrire des messages courts et polis à un bureau ou à un responsable'),
  ],
};

const C = 'student-life';
export default [
  lesson(C, 1, ['enrolling-at-university', 's-inscrire-a-l-universite'],
    b('Enrolling at university', 'S’inscrire à l’université'),
    b('Understand the university office, give your documents and ask for what you need.', 'Comprendre le service de la scolarité, donner ses documents et demander ce dont on a besoin.'),
    [b('Name the usual documents', 'Nommer les documents habituels'), b('Speak at the desk', 'Parler au guichet'), b('Write to the university office', 'Écrire à la scolarité')],
    13,
    [
      card(b('Two enrolments', 'Deux inscriptions'), b('The office that handles your file is called **la scolarité**. You often enrol twice. **L’inscription administrative**: you give your documents, you pay, you receive your student card. **L’inscription pédagogique**: you choose your courses and your groups.', 'Le service qui s’occupe de votre dossier s’appelle **la scolarité**. On s’inscrit souvent deux fois. **L’inscription administrative** : vous donnez vos documents, vous payez, vous recevez votre carte étudiante. **L’inscription pédagogique** : vous choisissez vos cours et vos groupes.'), {
        ex: [
          ['Je viens pour mon inscription administrative.', 'I’m here for my administrative enrolment.'],
          ['Où est-ce que je choisis mes groupes ?', 'Where do I choose my groups?'],
          ['J’ai besoin d’un certificat de scolarité.', 'I need a certificate of enrolment.'],
        ],
      }),
      hear('Bonjour, ici le service de la scolarité. Nous avons reçu votre dossier, mais il manque la traduction de votre acte de naissance. Vous pouvez l’apporter au bureau douze, du lundi au jeudi, de neuf heures à midi. Attention, le bureau est fermé le vendredi. Bonne journée.', b('Why is the office calling?', 'Pourquoi le bureau appelle-t-il ?'), [
        b('A document is missing', 'Il manque un document'),
        b('The file arrived too late', 'Le dossier est arrivé trop tard'),
        b('The office has moved', 'Le bureau a déménagé'),
        b('The fees are not paid', 'Les frais ne sont pas payés'),
      ], { voice: 'f', explain: b('« Il manque la traduction » = the translation is not in the file.', '« Il manque la traduction » = la traduction n’est pas dans le dossier.') }),
      pairs(b('Match each document with what it shows.', 'Associez chaque document à ce qu’il montre.'), [
        ['un relevé de notes', b('your marks', 'vos notes')],
        ['un acte de naissance', b('where and when you were born', 'où et quand vous êtes né')],
        ['un certificat de scolarité', b('that you are a student', 'que vous êtes étudiant')],
        ['un justificatif de domicile', b('your address', 'votre adresse')],
        ['une attestation d’assurance', b('that you are insured', 'que vous êtes assuré')],
      ]),
      tip(b('Pay this before you enrol', 'À payer avant l’inscription'), b('Almost every student needs a certificate for the **contribution de vie étudiante et de campus**, called **la CVEC** (say « cévec »). For 2026-2027 it costs **105 €**. You pay it online on cvec.etudiant.gouv.fr **before** you enrol, then you show the certificate. Refugees and students with a scholarship from the Crous or the French government do not pay, but they need the certificate too.', 'Presque tous les étudiants ont besoin d’une attestation pour la **contribution de vie étudiante et de campus**, appelée **la CVEC** (on dit « cévec »). Pour 2026-2027, elle coûte **105 €**. On la paie en ligne sur cvec.etudiant.gouv.fr **avant** l’inscription, puis on montre l’attestation. Les réfugiés et les étudiants qui ont une bourse du Crous ou du gouvernement français ne paient pas, mais ils ont aussi besoin de l’attestation.'), {
        ex: [['J’ai déjà payé en ligne : voici mon attestation.', 'I have already paid online: here is my certificate.']],
      }),
      dlg(b('At the university office', 'Au bureau de la scolarité'), b('Ravi is enrolling in his first year.', 'Ravi s’inscrit en première année.'), [['Ravi', 'm'], ['L’agente', 'f']], [
        [1, 'Bonjour, je vous écoute.', 'Hello, how can I help you?'],
        [0, { options: ['Bonjour madame, je viens pour mon inscription en première année.', 'Bonjour madame, j’ai fini ma première année et je suis très content.', 'Salut ! La première année, c’est ici ou il faut aller ailleurs ?'], explain: b('Greet, then say why you are here: « Je viens pour… »', 'Saluez, puis dites pourquoi vous êtes là : « Je viens pour… »') }],
        [1, 'Très bien. Vous avez votre attestation et une pièce d’identité ?', 'Very well. Do you have your certificate and an identity document?'],
        [0, 'Oui, voici mon attestation et mon passeport.', 'Yes, here are my certificate and my passport.'],
        [1, 'Merci. Il me faut aussi vos relevés de notes, traduits en français.', 'Thank you. I also need your transcripts, translated into French.'],
        [0, { options: ['La traduction n’est pas prête. Est-ce que je peux vous l’envoyer par mail ?', 'Mes notes sont très bonnes, surtout en biologie. Merci beaucoup !', 'Je n’ai pas besoin de traduction : je comprends très bien ce qui est écrit.'] }],
        [1, 'Oui, mais avant vendredi. Voici notre adresse.', 'Yes, but before Friday. Here is our address.'],
        [0, { options: ['D’accord, avant vendredi. Et la carte étudiante, je la reçois quand ?', 'D’accord, je vous l’envoie la semaine prochaine, c’est promis.', 'D’accord, vendredi, je viens chercher la traduction chez vous.'], explain: b('Repeat the deadline, then ask your question.', 'Répétez la date limite, puis posez votre question.') }],
        [1, 'Dans une dizaine de jours, ici, à l’accueil.', 'In about ten days, here, at the front desk.'],
      ]),
      gap(P.completeText, 'Je voudrais m’inscrire ___ licence de biologie. J’ai payé la CVEC, mais il ___ un document : la traduction de mon diplôme. Est-ce que je peux l’___ demain ?', ['en', 'manque', 'apporter'], {
        choices: [['en', 'à', 'sur'], ['manque', 'manquent', 'manquer'], ['apporter', 'apporté', 'apporte']],
        tr: 'I would like to enrol in a biology degree. I have paid the CVEC, but a document is missing: the translation of my diploma. Can I bring it tomorrow?',
        explain: b('« Il manque » stays singular, even before a plural: il manque deux documents.', '« Il manque » reste au singulier, même devant un pluriel : il manque deux documents.'),
      }),
      ord(P.order, 'Est-ce que je peux payer en trois fois ?', { tr: 'Can I pay in three instalments?' }),
      doc({ look: 'email', title: b('Email from the university office', 'Courriel de la scolarité'), text: 'Objet : changement de groupe\n\nBonjour,\n\nLe groupe 4 du mardi matin est complet. Nous vous avons donc inscrit dans le groupe 6, le jeudi de 14 h à 16 h, salle B 203.\n\nSi cet horaire n’est pas possible pour vous, répondez à ce message avant le 12 janvier et expliquez pourquoi.\n\nCordialement,\nLe service de la scolarité' },
        b('Thursday afternoon suits the student. What must he do?', 'Le jeudi après-midi convient à l’étudiant. Que doit-il faire ?'), [
          b('Nothing, he is already in group 6', 'Rien, il est déjà dans le groupe 6'),
          b('Reply before 12 January', 'Répondre avant le 12 janvier'),
          b('Go to group 4 on Tuesday morning', 'Aller dans le groupe 4 le mardi matin'),
          b('Choose another group at the office', 'Choisir un autre groupe au bureau'),
        ], { explain: b('« Si cet horaire n’est pas possible… répondez »: he only answers if there is a problem.', '« Si cet horaire n’est pas possible… répondez » : il répond seulement s’il y a un problème.') }),
      write(b('An email to the office (40 to 80 words)', 'Un courriel à la scolarité (40 à 80 mots)'), b('You need a certificate of enrolment for your bank. There is also a mistake in your first name on your student card. Write to the university office.', 'Vous avez besoin d’un certificat de scolarité pour la banque. Il y a aussi une erreur dans votre prénom sur la carte étudiante. Écrivez à la scolarité.'), 40, 80, [
        b('Who you are and what you study', 'Qui vous êtes et ce que vous étudiez'),
        b('What you need, and why', 'Ce dont vous avez besoin, et pourquoi'),
        b('The mistake on the card', 'L’erreur sur la carte'),
        b('Thanks and a polite ending', 'Un remerciement et une formule de fin'),
      ], 'Madame, Monsieur,\n\nJe suis inscrite en première année de biologie depuis la semaine dernière. J’ai besoin d’un certificat de scolarité pour ouvrir un compte en banque. Pouvez-vous me l’envoyer par courriel ?\n\nIl y a aussi une erreur sur ma carte étudiante : mon prénom s’écrit Leïla, avec un tréma. Que dois-je faire ?\n\nMerci d’avance pour votre aide.\n\nCordialement,\nLeïla Haddad', { phrases: ['Je suis inscrit(e) en…', 'J’ai besoin de… pour…', 'Il y a une erreur sur…', 'Merci d’avance pour votre aide.'] }),
      say('Bonjour, j’ai besoin d’un certificat de scolarité, s’il vous plaît.', 'Hello, I need a certificate of enrolment, please.'),
    ],
    [
      b('La scolarité handles your file: « Je viens pour mon inscription. »', 'La scolarité s’occupe de votre dossier : « Je viens pour mon inscription. »'),
      b('« Il manque un document » = one document is not there yet.', '« Il manque un document » = un document n’est pas encore là.'),
      b('Repeat the deadline before you leave the desk.', 'Répétez la date limite avant de quitter le guichet.'),
    ],
    [['la scolarité', b('the enrolment and student records office', 'le bureau des inscriptions')], ['s’inscrire', b('to enrol', 'donner son nom pour suivre des cours')], ['un relevé de notes', b('a transcript', 'document avec toutes les notes')], ['une attestation', b('a certificate, written proof', 'document qui prouve quelque chose')], ['traduit', b('translated', 'passé d’une langue à une autre')]],
  ),

  lesson(C, 2, ['finding-a-student-room', 'trouver-une-chambre-etudiante'],
    b('Finding a room', 'Trouver une chambre'),
    b('Read an advert, call the owner, see the room, and know what to say when you are asked for a guarantor.', 'Lire une annonce, appeler le propriétaire, visiter et savoir quoi répondre quand on vous demande un garant.'),
    [b('Choose a kind of housing', 'Choisir un type de logement'), b('Ask the right questions', 'Poser les bonnes questions'), b('Call and arrange a viewing', 'Appeler et fixer une visite')],
    13,
    [
      card(b('Four kinds of housing', 'Quatre façons de se loger'), b('**Le Crous** is the public service for student life: rooms, meals, scholarships. For other housing, you contact an owner or flatmates.', '**Le Crous** est le service public de la vie étudiante : chambres, repas, bourses. Pour les autres logements, on s’adresse à un propriétaire ou à des colocataires.'), {
        ex: [
          ['J’ai une chambre dans une résidence universitaire du Crous.', 'I have a room in a Crous student residence.'],
          ['Je vis en colocation avec deux étudiantes.', 'I share a flat with two students.'],
          ['Je loue un studio meublé près du campus.', 'I rent a furnished studio near the campus.'],
          ['J’ai une chambre chez l’habitant : je vis chez une dame retraitée.', 'I have a room in someone’s home: I live with a retired lady.'],
        ],
      }),
      doc({ look: 'ad', title: b('A room to rent', 'Chambre à louer'), text: 'Chambre meublée chez l’habitant, 12 m², à dix minutes du campus en tramway.\n\nLoyer | 390 €, charges comprises\nDépôt de garantie | 390 €\nLibre | le 1er février\n\nCuisine et salle de bains partagées. Quartier calme, jardin. Pour une personne sérieuse et non fumeuse. Téléphoner après 18 h.' },
        b('What does « charges comprises » mean?', 'Que veut dire « charges comprises » ?'), [
          b('The 390 € also covers water and shared costs', 'Les 390 € couvrent aussi l’eau et les frais communs'),
          b('Water and shared costs are paid on top', 'L’eau et les frais communs se paient en plus'),
          b('The first month of rent is free', 'Le premier mois de loyer est gratuit'),
          b('The furniture must be bought from the owner', 'Il faut acheter les meubles au propriétaire'),
        ], { explain: b('charges comprises = nothing to add for the shared costs. « Hors charges » is the opposite.', 'charges comprises = rien à ajouter pour les frais communs. « Hors charges » est le contraire.') }),
      hear('Salut Noura, c’est Mathis, de la colocation rue des Lilas. Tu peux visiter la chambre demain à dix-huit heures trente. Sonne chez Perrin, au deuxième étage. Par contre, on a un chat, alors dis-moi si tu es allergique. À demain !', b('What does Mathis want to know?', 'Que veut savoir Mathis ?'), [
        b('If the cat is a problem for her', 'Si le chat est un problème pour elle'),
        b('If she has a cat', 'Si elle a un chat'),
        b('If she can come at six', 'Si elle peut venir à six heures'),
        b('If she knows the street', 'Si elle connaît la rue'),
      ], { voice: 'm', explain: b('« Dis-moi si tu es allergique »: there is already a cat in the flat, and Mathis wants to know if that is a problem for Noura.', '« Dis-moi si tu es allergique » : il y a déjà un chat dans l’appartement, et Mathis veut savoir si c’est un problème pour Noura.') }),
      sort(b('What is each question about?', 'De quoi parle chaque question ?'), [b('the cost', 'le prix'), b('life in the flat', 'la vie dans le logement'), b('the papers', 'les papiers')], [
        ['Le dépôt de garantie est de combien ?', 0],
        ['Est-ce que je peux inviter des amis ?', 1],
        ['Quels documents faut-il dans le dossier ?', 2],
        ['L’électricité est comprise dans le loyer ?', 0],
        ['Qui fait le ménage dans la cuisine ?', 1],
        ['Quand est-ce qu’on signe le bail ?', 2],
      ]),
      card(b('« Vous avez un garant ? »', '« Vous avez un garant ? »'), b('**Un garant** is a person who pays the rent if you cannot. You know nobody in France? Think of **Visale**, a free guarantee with conditions of age and rent. Students from outside the European Union also need a student visa or permit that is already valid. You apply on visale.fr **before** you sign the lease. If Visale pays for you, you pay the money back later. The document is called « un visa Visale »: it has nothing to do with the visa in your passport!', '**Un garant** est une personne qui paie le loyer si vous ne pouvez pas. Vous ne connaissez personne en France ? Pensez à **Visale**, une garantie gratuite, avec des conditions d’âge et de loyer. Les étudiants hors Union européenne doivent aussi avoir un visa ou un titre de séjour étudiant déjà valable. On fait la demande sur visale.fr **avant** de signer le bail. Si Visale paie pour vous, vous remboursez ensuite. Le document s’appelle « un visa Visale » : rien à voir avec le visa de votre passeport !'), {
        ex: [
          ['Mes parents vivent à l’étranger, mais j’ai la garantie Visale.', 'My parents live abroad, but I have the Visale guarantee.'],
          ['Ma tante habite à Lyon et elle peut être ma garante.', 'My aunt lives in Lyon and she can be my guarantor.'],
        ],
      }),
      mc(P.best, [
        'Non, mais j’ai la garantie Visale. Je peux vous envoyer le document.',
        'Non, je ne connais personne ici. Tant pis, je cherche autre chose.',
        'Oui, le garant, c’est moi : je paie toujours mon loyer à temps.',
        'Oui, j’ai un visa dans mon passeport. Je peux vous le montrer.',
      ], { fr: 'Le propriétaire demande : « Vous avez un garant en France ? » Vos parents vivent à l’étranger, mais vous avez préparé votre dossier.', explain: b('Simply say no, then give your solution and offer to send the document.', 'Dites simplement non, puis donnez votre solution et proposez d’envoyer le document.') }),
      dlg(b('Calling the owner', 'Appeler le propriétaire'), b('Mina calls about the room in the advert.', 'Mina appelle pour la chambre de l’annonce.'), [['Mina', 'f'], ['Monsieur Garnier', 'm2']], [
        [1, 'Allô, oui ?', 'Hello, yes?'],
        [0, { options: ['Bonjour monsieur, je vous appelle pour la chambre. Elle est encore libre ?', 'Bonjour monsieur, je vous appelle parce que je loue ma chambre.', 'Allô ? C’est moi, pour la chambre. Alors, elle est à louer, oui ou non ?'] }],
        [1, 'Oui, elle est libre à partir du premier février. Vous êtes étudiante ?', 'Yes, it is available from the first of February. Are you a student?'],
        [0, 'Oui, je suis en deuxième année de droit. Qu’est-ce qu’il y a comme meubles ?', 'Yes, I am in my second year of law. What furniture is there?'],
        [1, 'Un lit, un bureau et une armoire. Vous voulez visiter la chambre ?', 'A bed, a desk and a wardrobe. Would you like to see the room?'],
        [0, { options: ['Oui, avec plaisir. Je suis libre mercredi, après quinze heures.', 'Non merci, je vous envoie l’argent demain et je visite plus tard.', 'Oui, j’ai déjà un lit et une armoire chez mes parents.'] }],
        [1, 'Alors mercredi à seize heures, au dix, rue du Moulin.', 'Wednesday at four then, at number ten, rue du Moulin.'],
        [0, { options: ['Mercredi à seize heures, au dix, rue du Moulin. C’est noté, merci !', 'Mercredi à dix heures, au seize, rue du Moulin. C’est noté, merci !', 'Mercredi à six heures, au dix, rue du Moulin. C’est noté, merci !'], explain: b('Repeat the day, the time and the address: he can correct you.', 'Répétez le jour, l’heure et l’adresse : il peut vous corriger.') }],
      ], true),
      gap(P.completeText, 'Bonjour monsieur, je vous écris ___ sujet de la chambre. Je l’ai visitée hier et elle me ___ beaucoup. Est-ce que je peux vous envoyer mon dossier ce soir ? Je voudrais ___ le bail rapidement.', ['au', 'plaît', 'signer'], {
        choices: [['au', 'à', 'du'], ['plaît', 'plaisent', 'plaire'], ['signer', 'signé', 'signe']],
        tr: 'Hello, I am writing to you about the room. I saw it yesterday and I like it very much. Can I send you my file this evening? I would like to sign the lease quickly.',
      }),
      trap(b('Private owner: never pay before the viewing', 'Chez un particulier, ne payez jamais avant la visite'), b('A real owner lets you see the room and signs a lease. If someone asks for money first and promises to post the keys, stop there. You can refuse politely. The Crous is different: you pay a booking fee to confirm your room.', 'Un vrai propriétaire vous montre la chambre et signe un bail. Si quelqu’un demande d’abord de l’argent et promet d’envoyer les clés par la poste, arrêtez tout. Vous pouvez refuser poliment. Avec le Crous, c’est différent : on paie des frais de réservation pour confirmer sa chambre.'), {
        ex: [
          ['Je préfère visiter la chambre avant de payer.', 'I prefer to see the room before I pay.'],
          ['Je paierai le dépôt de garantie le jour de la signature.', 'I will pay the deposit on the day we sign.'],
        ],
      }),
      say('Bonjour, je vous appelle pour la chambre à louer. Elle est encore libre ?', 'Hello, I am calling about the room to rent. Is it still available?'),
    ],
    [
      b('charges comprises = the shared costs are in the rent.', 'charges comprises = les frais communs sont dans le loyer.'),
      b('No guarantor? Say so and offer the Visale document.', 'Pas de garant ? Dites-le et proposez le document Visale.'),
      b('With a private owner: see the room, sign, then pay.', 'Chez un particulier : on visite, on signe, puis on paie.'),
    ],
    [['meublé', b('furnished', 'avec des meubles')], ['une colocation', b('a flat share', 'un logement partagé')], ['un garant', b('a guarantor', 'personne qui paie si vous ne pouvez pas')], ['le bail', b('the lease', 'contrat pour louer un logement')], ['un dossier', b('a file, a set of documents', 'ensemble de documents')]],
  ),

  lesson(C, 3, ['student-job', 'trouver-un-job-etudiant'],
    b('The student job', 'Le job étudiant'),
    b('Find a part-time job, say when you are free, and change a shift when you have an exam.', 'Trouver un petit travail, dire quand on est libre et changer un horaire en période d’examens.'),
    [b('Say when you are available', 'Donner ses disponibilités'), b('Answer simple interview questions', 'Répondre à des questions simples d’entretien'), b('Write to your manager', 'Écrire à son responsable')],
    13,
    [
      card(b('Words for a part-time job', 'Les mots du petit boulot'), b('A few words come back in every advert and every conversation.', 'Quelques mots reviennent dans chaque annonce et chaque conversation.'), {
        table: {
          head: [b('Word', 'Mot'), b('Meaning', 'Sens')],
          rows: [
            ['à temps partiel', b('part-time', 'moins d’heures qu’à temps plein')],
            ['un service', b('a shift', 'une période de travail, le midi ou le soir par exemple')],
            ['un essai', b('a trial: a very short test before the contract', 'un test très court, avant le contrat')],
            ['ponctuel, ponctuelle', b('punctual', 'qui arrive à l’heure')],
          ],
        },
        ex: [
          ['Je cherche un job étudiant à temps partiel.', 'I am looking for a part-time student job.'],
          ['Je suis disponible le soir et le week-end.', 'I am available in the evening and at the weekend.'],
        ],
      }),
      doc({ look: 'ad', title: b('In the bakery window', 'Dans la vitrine de la boulangerie'), text: 'CHERCHE VENDEUR OU VENDEUSE\n\nSamedi et dimanche | 7 h à 13 h\nContrat | 12 heures par semaine\n\nVous êtes souriant, ponctuel et vous aimez parler avec les clients ? Vous n’avez jamais travaillé dans un magasin ? Pas de problème, nous vous formons.\n\nPassez à la boutique avec votre CV, du mardi au vendredi, l’après-midi.' },
        b('Who is this job for?', 'Pour qui est ce travail ?'), [
          b('Someone free at weekends, even a beginner', 'Une personne libre le week-end, même débutante'),
          b('Someone who can work on weekday evenings', 'Une personne qui peut travailler le soir en semaine'),
          b('Someone who already has a baker’s diploma', 'Une personne qui a déjà un diplôme de boulanger'),
          b('Someone who is looking for a full-time job', 'Une personne qui cherche un travail à plein temps'),
        ], { explain: b('« Nous vous formons » = we will teach you the job. No experience is needed.', '« Nous vous formons » = nous vous apprenons le travail. L’expérience n’est pas nécessaire.') }),
      tip(b('Two rules for students from outside the European Union', 'Deux règles pour les étudiants hors Union européenne'), b('With a student visa or permit, you can work up to **964 hours a year**, or 60% of full time. Above that, you may lose your permit. The rule is different for Algerian students. Since 1 July 2026, students from outside the European Union, the European Economic Area and Switzerland without a needs-based scholarship no longer receive the **APL** housing aid in general, but those who work may still have it. Checked in December 2026 on service-public.gouv.fr.', 'Avec un visa ou un titre de séjour étudiant, vous pouvez travailler jusqu’à **964 heures par an**, soit 60 % d’un temps plein. Au-delà, vous risquez de perdre votre titre. La règle est différente pour les étudiants algériens. Depuis le 1er juillet 2026, les étudiants hors Union européenne, Espace économique européen et Suisse, sans bourse sur critères sociaux, ne reçoivent plus, en général, l’aide au logement **APL**, mais ceux qui travaillent peuvent encore y avoir droit. Vérifié en décembre 2026 sur service-public.gouv.fr.'), {
        ex: [['Combien d’heures par semaine est-ce que je vais travailler ?', 'How many hours a week will I work?']],
      }),
      hear('Bonjour Amina, c’est Paul, du café des Arts. Votre CV m’intéresse. Est-ce que vous pouvez venir jeudi à seize heures pour un essai d’une heure ? Mettez des chaussures confortables et apportez une pièce d’identité. Si vous n’êtes pas libre, rappelez-moi avant ce soir. Merci !', b('What will Amina do on Thursday?', 'Que va faire Amina jeudi ?'), [
        b('Show what she can do', 'Montrer ce qu’elle sait faire'),
        b('Sign her contract', 'Signer son contrat'),
        b('Bring her CV to Paul', 'Apporter son CV à Paul'),
        b('Buy comfortable shoes', 'Acheter des chaussures confortables'),
      ], { voice: 'm2', explain: b('« Un essai d’une heure »: Paul wants to see how she works. A trial is very short. To work there afterwards, you need a contract and a wage.', '« Un essai d’une heure » : Paul veut voir comment elle travaille. Un essai est très court. Pour travailler ensuite, il faut un contrat et un salaire.') }),
      gap(P.completeText, 'Je suis disponible ___ week-end. Le mercredi, je peux travailler ___ partir de quatorze heures. Pendant les vacances, je suis libre ___ les jours.', ['le', 'à', 'tous'], {
        choices: [['le', 'dans', 'sur'], ['à', 'de', 'en'], ['tous', 'tout', 'toutes']],
        tr: 'I am available at the weekend. On Wednesdays, I can work from 2 p.m. During the holidays, I am free every day.',
        explain: b('« Le week-end » = every weekend. « Tous les jours » = every day.', '« Le week-end » = chaque week-end. « Tous les jours » = chaque jour.'),
      }),
      sort(b('What is the student talking about?', 'De quoi parle l’étudiant ?'), [b('availability', 'ses disponibilités'), b('experience', 'son expérience'), b('strong points', 'ses qualités')], [
        ['Je suis libre tous les samedis.', 0],
        ['J’ai déjà gardé des enfants.', 1],
        ['J’arrive toujours à l’heure.', 2],
        ['Je n’ai pas cours le lundi.', 0],
        ['L’été dernier, j’ai travaillé dans un magasin.', 1],
        ['Je reste calme quand il y a du monde.', 2],
      ]),
      dlg(b('A short interview', 'Un petit entretien'), b('Amina meets Paul at the café.', 'Amina rencontre Paul au café.'), [['Amina', 'f'], ['Paul', 'm2']], [
        [1, 'Bonjour Amina, asseyez-vous. Vous avez déjà travaillé dans un café ?', 'Hello Amina, have a seat. Have you ever worked in a café?'],
        [0, { options: ['Non, mais j’ai vendu des glaces l’été dernier et j’aime le contact.', 'Non, jamais. Je ne sais rien faire et j’ai un peu peur des clients.', 'Oui, je bois souvent un café ici, le matin, avec mes amies.'], explain: b('No experience in a café? Talk about similar work, then a strong point.', 'Pas d’expérience dans un café ? Parlez d’un travail semblable, puis d’une qualité.') }],
        [1, 'Très bien. Et vous êtes disponible quand ?', 'Very good. And when are you available?'],
        [0, { options: ['Le vendredi soir et tout le week-end. En semaine, j’ai cours.', 'Quand vous voulez, je peux manquer les cours sans problème.', 'Depuis septembre, j’habite ici avec ma sœur et mon frère.'] }],
        [1, 'Parfait. C’est douze heures par semaine, avec un contrat.', 'Perfect. It is twelve hours a week, with a contract.'],
        [0, { options: ['Très bien. Et quel est le salaire, s’il vous plaît ?', 'Un contrat ? Non merci, je préfère travailler sans.', 'À midi ? D’accord, je viens tous les jours à midi.'] }],
        [1, 'Vous commencez au Smic et vous gardez vos pourboires. Ça vous va ?', 'You start on the minimum wage and you keep your tips. Is that all right for you?'],
        [0, 'Oui, c’est parfait. Je peux commencer samedi.', 'Yes, that’s perfect. I can start on Saturday.'],
      ]),
      hear('Salut, c’est Inès ! Dis, est-ce que tu peux me remplacer samedi matin ? J’ai un examen lundi et je dois réviser. En échange, je prends ton service de dimanche soir. Réponds-moi avant ce soir, parce que je dois prévenir Paul. Merci !', b('What does Inès suggest?', 'Que propose Inès ?'), [
        b('Swapping two shifts', 'Échanger deux services'),
        b('Revising together on Monday', 'Réviser ensemble lundi'),
        b('Working together on Saturday', 'Travailler ensemble samedi'),
        b('Changing the date of the exam', 'Changer la date de l’examen'),
      ], { voice: 'f2', explain: b('« Me remplacer » + « en échange » : you do her shift, she does yours.', '« Me remplacer » + « en échange » : vous faites son service, elle fait le vôtre.') }),
      ord(P.order, 'Je peux commencer la semaine prochaine, après mes examens.', { tr: 'I can start next week, after my exams.' }),
      write(b('A message to your manager (40 to 70 words)', 'Un message à votre responsable (40 à 70 mots)'), b('You have an exam on Saturday morning and you cannot work. Your colleague Inès can replace you. Write to Paul, your manager.', 'Vous avez un examen samedi matin et vous ne pouvez pas travailler. Votre collègue Inès peut vous remplacer. Écrivez à Paul, votre responsable.'), 40, 70, [
        b('The day and the problem', 'Le jour et le problème'),
        b('The reason', 'La raison'),
        b('Your solution', 'Votre solution'),
        b('A question to get his agreement', 'Une question pour avoir son accord'),
      ], 'Bonjour Paul,\n\nJe vous écris au sujet de samedi. Je ne peux pas travailler le matin, parce que j’ai un examen à neuf heures. J’ai parlé avec Inès : elle peut me remplacer, et je prends son service de dimanche soir. Est-ce que cela vous convient ?\n\nMerci d’avance et bonne journée,\nAmina', { phrases: ['Je vous écris au sujet de…', 'Je ne peux pas… parce que…', '… peut me remplacer.', 'Est-ce que cela vous convient ?'] }),
    ],
    [
      b('Give clear times: le vendredi soir, le week-end, à partir de 14 h.', 'Donnez des horaires clairs : le vendredi soir, le week-end, à partir de 14 h.'),
      b('No experience? Talk about similar work and a strong point.', 'Pas d’expérience ? Parlez d’un travail semblable et d’une qualité.'),
      b('A problem with a shift: day, reason, solution.', 'Un problème d’horaire : le jour, la raison, la solution.'),
    ],
    [['disponible', b('available', 'libre')], ['remplacer', b('to replace, to fill in for', 'travailler à la place de quelqu’un')], ['le Smic', b('the legal minimum wage', 'le salaire minimum légal')], ['un pourboire', b('a tip', 'argent que le client donne en plus')], ['former', b('to train', 'apprendre un travail à quelqu’un')]],
  ),
];
